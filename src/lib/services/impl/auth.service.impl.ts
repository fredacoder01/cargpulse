import { LoginResponseDto } from '@/lib/dto/admin.dto';
import { Admin, IAdmin } from '@/lib/models/admin.model';
import { CustomError } from '@/lib/utils/customError.utils';
import { generateToken } from '@/lib/utils/token.utils';
import bcrypt from 'bcryptjs';
import { AuthService } from '../auth.service';

class AuthServiceImpl implements AuthService {
    async login(email: string, password: string): Promise<LoginResponseDto> {
        const admin: IAdmin | null = await Admin.findOne({ email });
        if (!admin) {
            throw new CustomError(400, 'Invalid email or password');
        }

        const isValid = await bcrypt.compare(password, admin.password);
        if (!isValid) {
            throw new CustomError(400, 'Invalid email or password');
        }

        const token = generateToken(admin._id.toString(), 'ADMIN');

        return {
            token,
            admin,
        };
    }
}

export default AuthServiceImpl;