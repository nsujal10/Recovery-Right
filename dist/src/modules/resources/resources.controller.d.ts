import { ResourcesService } from './resources.service';
import { UpdateResourceProgressDto } from './dto/resource.dto';
export declare class ResourcesController {
    private readonly resourcesService;
    constructor(resourcesService: ResourcesService);
    getAll(): Promise<{
        id: string;
        type: string;
        createdAt: Date;
        title: string;
        url: string;
        category: string | null;
    }[]>;
    getOne(id: string): Promise<{
        id: string;
        type: string;
        createdAt: Date;
        title: string;
        url: string;
        category: string | null;
    }>;
    updateProgress(userId: string, dto: UpdateResourceProgressDto): Promise<{
        id: string;
        userId: string;
        completed: boolean;
        resourceId: string;
        progressPercent: number;
    }>;
    getUserProgress(userId: string): Promise<({
        resource: {
            id: string;
            type: string;
            createdAt: Date;
            title: string;
            url: string;
            category: string | null;
        };
    } & {
        id: string;
        userId: string;
        completed: boolean;
        resourceId: string;
        progressPercent: number;
    })[]>;
}
