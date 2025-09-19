import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: function () {
        return this.provider === "local" || this.provider === "credentials";
      },
      minlength: 6,
    },
    googleId: {
      type: String,
      sparse: true,
    },
    provider: {
      type: String,
      enum: ["local", "google", "credentials"],
      default: "local",
    },
    type: {
      type: String,
      enum: ["tourist", "artisan", "government"],
      default: "tourist",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ✅ Compound unique indexes (email+type)
UserSchema.index({ email: 1, type: 1 }, { unique: true });

// 🔑 Pre-save hook logic
UserSchema.pre("save", async function (next) {
  const User = mongoose.models.User;

  // 1. If user already exists with same email in another type → enforce same username
  if (this.isNew) {
    const existingUser = await User.findOne({ email: this.email });

    if (existingUser) {
      // enforce same username
      this.username = existingUser.username;

      // if they try to create another account in the SAME type → block
      if (existingUser.type === this.type) {
        return next(
          new Error(
            `User with email ${this.email} already registered as ${this.type}. Please login.`
          )
        );
      }
    }
  }

  // 2. Hash password if modified
  if (this.isModified("password") && this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }

  // 3. Ensure provider consistency
  if (this.googleId) {
    this.provider = "google";
  } else if (!this.provider) {
    this.provider = "local";
  }

  next();
});

// Prevent model overwrite in dev/hot-reload
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
