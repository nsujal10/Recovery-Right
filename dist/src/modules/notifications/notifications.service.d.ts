import { PrismaService } from '../../prisma/prisma.service';
export declare class NotificationsService {
    private prisma;
    constructor(prisma: PrismaService);
    getAll(userId: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        message: string;
        read: boolean;
    }[]>;
    markAsRead(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        message: string;
        read: boolean;
    }>;
}
