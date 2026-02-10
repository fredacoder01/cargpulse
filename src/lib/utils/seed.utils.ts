import bcrypt from "bcryptjs";
import { Admin } from "../models/admin.model";

export default async function runSeed() {
    console.log("[SEED] ▶️ Seeding started...");

    const adminEmail = "admin@cargopulse.com";
    const adminPlainPassword = "admin@CargoPulse123";

    let admin = await Admin.findOne({ email: adminEmail });
    if (!admin) {
        const hashedPassword = await bcrypt.hash(adminPlainPassword, 10);
        await new Admin({
            email: adminEmail,
            password: hashedPassword,
        }).save();
    }
}
