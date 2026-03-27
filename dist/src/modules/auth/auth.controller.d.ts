import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    getMe(userId: string): Promise<{
        settings: {
            id: string;
            userId: string;
            createdAt: Date;
            updatedAt: Date;
            notificationsEnabled: boolean;
            theme: string;
            language: string;
        } | null;
    } & {
        id: string;
        userId: string;
        fullName: string | null;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
