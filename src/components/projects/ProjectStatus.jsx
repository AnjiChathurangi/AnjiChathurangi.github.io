
import { Badge } from '../common/Badge'

const STATUS_VARIANTS = {
    completed: 'success',
    published: 'success',
    'in progress': 'accent',
    'in development': 'accent',
    ongoing: 'accent',
    planned: 'neutral',
}

/**
 * Displays a project status only when one
 * has been explicitly defined in the project data.
 */
export function ProjectStatus({ status, className = '' }) {
    if (!status || !status.trim()) {
        return null
    }

    const normalizedStatus = status.trim().toLowerCase()

    const variant =
        STATUS_VARIANTS[normalizedStatus] || 'neutral'

    return (
        <Badge variant={variant} className={className}>
            <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
            />

            {status}
        </Badge>
    )
}
