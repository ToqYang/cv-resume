import { homeConfig } from './homeConfig';
import { personName, profileImageUrl, siteUrl } from './siteSeo';

const personId = `${siteUrl}#person`;

export const portfolioSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': personId,
			name: personName,
			jobTitle: homeConfig.EN.role,
			description: homeConfig.EN.description,
			url: siteUrl,
			image: profileImageUrl,
			sameAs: ['https://github.com/ToqYang', 'https://www.linkedin.com/in/toqyang/'],
			knowsAbout: homeConfig.EN.skills.map(({ title }) => title)
		},
		{
			'@type': 'WebSite',
			'@id': `${siteUrl}#website`,
			name: `${personName} · Portfolio`,
			url: siteUrl,
			inLanguage: ['en', 'es'],
			author: { '@id': personId }
		}
	]
};
