/**
 * SlinkyPixels : JSON-LD
 *
 * schema.org structured data builders. Entities are linked by `@id`, so the
 * site, the person and each page refer to one another instead of repeating
 * themselves.
 */
const OWNER = 'Aaron Bentley'

const siteUrl = () => process.env.APP_URL!.replace(/\/$/, '')

const absolute = (path: string) => `${siteUrl()}${path}`

const personId = () => absolute('/#person')

const websiteId = () => absolute('/#website')

const person = () => ({
    '@type': 'Person',
    '@id': personId(),
    name: OWNER,
    url: absolute('/')
})

/**
 * Frontpage: the website and the person behind it
 */
export const buildSiteJsonLd = () => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': websiteId(),
            url: absolute('/'),
            name: process.env.APP_TITLE!,
            description: process.env.APP_DESCRIPTION!,
            inLanguage: 'en-GB',
            publisher: { '@id': personId() }
        },
        person()
    ]
})

/**
 * A work item: the project itself plus its breadcrumb trail
 */
export const buildWorkJsonLd = ({
    slug,
    title,
    description,
    date,
    image,
    url,
    role,
    uses
}: {
    slug: string
    title: string
    description?: string | null
    /**
     * ISO date, e.g. '2026-11-01'
     */
    date?: string | null
    image?: string | null
    /**
     * The project's own site, if it has one
     */
    url?: string | null
    role?: string | null
    uses?: string[] | null
}) => {
    const pageUrl = absolute(`/work/${slug}/`)

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CreativeWork',
                '@id': `${pageUrl}#work`,
                url: pageUrl,
                name: title,
                ...(description && { description }),
                ...(date && { dateCreated: date }),
                ...(image && { image }),
                ...(url && { sameAs: url }),
                ...(role && { creditText: role }),
                ...(uses?.length && { keywords: uses.join(', ') }),
                inLanguage: 'en-GB',
                author: { '@id': personId() },
                isPartOf: { '@id': websiteId() }
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: absolute('/')
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Work',
                        item: absolute('/work/')
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: title,
                        item: pageUrl
                    }
                ]
            },
            person()
        ]
    }
}
