export interface Group {
    id: string;
    name: string;
    invitation_code: string;
    created_by: string;
    created_at: string;
    member_count?: string; // Present in list view
}

export interface GroupMember {
    id: string;
    name: string;
    email: string;
    joined_at: string;
}

export interface GroupDetail {
    group: Group;
    members: GroupMember[];
}
