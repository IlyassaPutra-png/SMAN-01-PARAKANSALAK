import { Award } from 'lucide-react'
import { Badge, Card, ImageContainer } from '@/components/ui'
import type { AchievementItem } from '@/types'
import { cn } from '@/lib/utils'

export interface AchievementCardProps {
  item: AchievementItem
  className?: string
}

const levelVariant: Record<AchievementItem['level'], 'yellow' | 'green' | 'info'> = {
  Nasional: 'yellow',
  Provinsi: 'green',
  Kabupaten: 'info',
}

export function AchievementCard({ item, className }: AchievementCardProps) {
  return (
    <Card
      interactive
      accent="top-yellow"
      className={cn('group flex h-full flex-col overflow-hidden', className)}
    >
      <div className="relative overflow-hidden">
        <ImageContainer
          src={item.image}
          alt={item.title}
          aspectRatio="4/3"
          className="rounded-none"
          imgClassName="rounded-none transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge variant={levelVariant[item.level]} size="sm">
            <Award className="h-3 w-3" />
            {item.level}
          </Badge>
          <Badge variant="dark" size="sm">
            {item.year}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            {item.category}
          </span>
          <h3 className="font-display text-lg font-bold leading-snug text-ink">{item.title}</h3>
          <p className="text-sm leading-relaxed text-ink-secondary">{item.description}</p>
        </div>

        <div className="mt-4 border-t border-line pt-3 text-xs font-medium text-ink-secondary">
          {item.studentOrTeam}
        </div>
      </div>
    </Card>
  )
}
