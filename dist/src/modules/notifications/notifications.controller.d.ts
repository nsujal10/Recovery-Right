import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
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
