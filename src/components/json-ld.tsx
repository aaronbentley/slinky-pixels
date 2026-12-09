/**
 * SlinkyPixels : JSON-LD
 * Renders schema.org structured data as a script tag
 */
export const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
    <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
            // Escape "<" so content can't close the script tag
            __html: JSON.stringify(data).replace(/</g, '\\u003c')
        }}
    />
)
