import { PrismaService } from '../../prisma/prisma.service';
export declare class AuthService {
    private prisma;
    constructor(prisma: PrismaService);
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
