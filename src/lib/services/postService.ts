import type { PostDTO } from '$lib/dtos/PostDTO';

export type PostMetadata = Omit<PostDTO, 'slug' | 'href' | 'period' | 'colors'> & {
	year: number;
	month: number;
	colors: string;
};

/**
 * Slugs from before the URLs moved to `/posts/<year>/<month>/<slug>` with English slugs.
 * Old links keep working through a permanent redirect.
 */
export const LEGACY_SLUGS: Record<string, string> = {
	bildbeschreibung: 'image-captioning',
	'kennzeichen-anonymisierung': 'license-plate-anonymization',
	'semantische-suche': 'semantic-search',
	'feuerwehr-oberriet': 'fire-department-oberriet'
};

export function postHref(slug: string, year: number, month: number): string {
	return `/posts/${year}/${String(month).padStart(2, '0')}/${slug}`;
}

export function toPostDTO(slug: string, metadata: PostMetadata): PostDTO {
	return {
		slug,
		href: postHref(slug, metadata.year, metadata.month),
		title: metadata.title,
		description: metadata.description,
		icon: metadata.icon,
		category: metadata.category,
		period: `${new Date(metadata.year, metadata.month - 1).toLocaleString('de-DE', { month: 'long' })} ${metadata.year}`,
		url: metadata.url || '',
		github: metadata.github || '',
		gif: metadata.gif || '',
		colors: metadata.colors.split(',').map((c: string) => c.trim()),
		sources: metadata.sources || []
	};
}

export async function loadPosts(limit?: number): Promise<PostDTO[]> {
	// Only the frontmatter. The `?meta` query makes these separate module instances from the
	// ones the post page imports dynamically, so the bundler can drop each compiled post body
	// here. Without it, every post's full content ends up in one chunk that every page loads.
	const files = import.meta.glob<PostMetadata>('../../content/posts/*', {
		query: '?meta',
		eager: true,
		import: 'metadata'
	});
	const posts = Object.entries(files)
		.map(([path, metadata]) => {
			const slug = path.split('/').pop()?.split('.')[0] || '';
			return { post: toPostDTO(slug, metadata), year: metadata.year, month: metadata.month };
		})
		.sort((a, b) => {
			if (a.year !== b.year) {
				return b.year - a.year;
			}
			return b.month - a.month;
		})
		.map(({ post }) => post);

	return limit ? posts.slice(0, limit) : posts;
}
