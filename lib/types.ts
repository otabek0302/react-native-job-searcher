export interface JobData {
    id: number;
    url: string;
    title?: string;
    company_name?: string;
    company_logo?: string;
    category?: string;
    tags?: string[];
    job_type?: string;
    publication_date?: string;
    candidate_required_location?: string;
    salary?: string;
    description?: string;
    company_logo_url?: string;
}

export interface RemotiveResponse {
    "0-legal-notice": string;
    "job-count": number;
    jobs: JobData[];
}

export interface JobTypeOption {
    label: string;
    value: string;
}

export interface CategoryData {
    id: number;
    name?: string;
}