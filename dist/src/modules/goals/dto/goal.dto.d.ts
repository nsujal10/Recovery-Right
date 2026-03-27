export declare class CreateGoalDto {
    title: string;
    targetDate?: string;
}
export declare class UpdateGoalDto {
    title?: string;
    targetDate?: string;
    completed?: boolean;
}
export declare class CreateMilestoneDto {
    title: string;
}
export declare class UpdateMilestoneDto {
    title?: string;
    completed?: boolean;
}
