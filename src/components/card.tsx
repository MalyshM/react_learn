import { Button, Card, Flex, Tag, Typography } from 'antd'

type Props = {
  title: string
  description?: string
  tags?: string[]
  done?: boolean
  onDelete?: () => void
}

const { Paragraph, Text } = Typography

export default function KanbanCard({ title, description, tags, done, onDelete }: Props) {
  return (
    <Card
      size="small"
      style={{
        borderRadius: 10,
        marginBottom: 8,
        background: done ? 'rgba(82, 196, 26, 0.08)' : 'rgba(255,255,255,0.8)',
        boxShadow: 'none',
      }}
      bodyStyle={{ padding: 12 }}
    >
      <Flex justify="space-between" align="flex-start" gap={8}>
        <div style={{ flex: 1 }}>
          <Text strong style={{ display: 'block', marginBottom: description ? 4 : 0 }}>
            {title}
          </Text>
          {description ? (
            <Paragraph style={{ margin: 0, color: 'rgba(0,0,0,0.65)' }}>{description}</Paragraph>
          ) : null}
          {tags?.length ? (
            <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {tags.map((t) => (
                <Tag key={t} color={done ? 'green' : 'purple'}>
                  {t}
                </Tag>
              ))}
            </div>
          ) : null}
        </div>
        {onDelete ? (
          <Button danger size="small" onClick={onDelete}>
            Удалить
          </Button>
        ) : null}
      </Flex>
    </Card>
  )
}

