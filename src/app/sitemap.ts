import { MetadataRoute } from 'next'
import { tools, projects } from '@/data/projects'
import { ofKind } from '@/data/items'
import { getSiteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = getSiteUrl()

    // Static routes
    const staticRoutes = [
        '',
        '/about',
        '/projects',
        '/tools',
        '/designs',
        '/research',
        '/contact',
        '/building',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    // Dynamic tool routes
    const toolRoutes = tools.map((tool) => ({
        url: `${baseUrl}/tools/${tool.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    // Dynamic project routes
    const projectRoutes = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    // In-progress projects
    const buildingRoutes = ofKind('Building').map((item) => ({
        url: `${baseUrl}/building/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    return [...staticRoutes, ...toolRoutes, ...projectRoutes, ...buildingRoutes]
}
