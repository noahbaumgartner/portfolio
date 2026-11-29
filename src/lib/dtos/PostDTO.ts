export interface PostSourceDTO {
	title: string;
	url: string;
}

export type PostCategory = 'project' | 'study';

export interface PostDTO {
	slug: string;
	/** Canonical path of the post page, `/posts/<year>/<month>/<slug>`. */
	href: string;
	period: string;
	title: string;
	description: string;
	icon: string;
	category: PostCategory;
	url: string;
	github?: string;
	gif?: string;
	colors: string[];
	sources?: PostSourceDTO[];
}
