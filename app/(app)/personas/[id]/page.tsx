import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ELEMENT_LIST } from '@/lib/validations/persona'

export default async function PersonaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: persona } = await supabase
    .from('personas')
    .select('*')
    .eq('id', id)
    .eq('user_id', user!.id)
    .single()

  if (!persona) notFound()

  const element = ELEMENT_LIST.find(e => e.code === persona.element_code)

  return (
    <div
      style={{
        padding: '40px 32px',
        fontFamily: 'var(--font-display)',
        color: 'var(--text)',
        maxWidth: '720px',
      }}
    >
      {/* 뒤로가기 */}
      <Link
        href="/personas"
        style={{ fontSize: '13px', color: 'var(--text-dim)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '28px' }}
      >
        ← 페르소나 목록
      </Link>

      {/* 프로필 헤더 */}
      <div
        style={{
          background: 'var(--bg-elev)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '28px',
          display: 'flex', flexDirection: 'column', gap: '20px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: 64, height: 64, borderRadius: '50%', flexShrink: 0,
              background: element ? `${element.color}22` : 'var(--bg-card)',
              border: `2px solid ${element?.color ?? 'var(--border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '26px',
            }}
          >
            {persona.avatar_url
              ? <img src={persona.avatar_url} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              : (element?.label.split(' ')[0] ?? '◎')
            }
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em' }}>{persona.name}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '2px' }}>@{persona.slug}</p>
          </div>
          <Link
            href={`/personas/${id}/edit`}
            style={{
              marginLeft: 'auto', padding: '7px 14px',
              border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              fontSize: '12px', color: 'var(--text-dim)', textDecoration: 'none',
              background: 'transparent',
            }}
          >
            편집
          </Link>
        </div>

        {/* 태그라인 */}
        {persona.tagline && (
          <p style={{ fontSize: '15px', color: 'var(--text-dim)', fontStyle: 'italic', lineHeight: 1.6 }}>
            "{persona.tagline}"
          </p>
        )}

        {/* 뱃지 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {persona.mbti && (
            <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '20px', background: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 }}>
              {persona.mbti}
            </span>
          )}
          {element && (
            <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '20px', background: `${element.color}18`, color: element.color, fontWeight: 600 }}>
              {element.label}
            </span>
          )}
          {persona.genre && (
            <span style={{ fontSize: '12px', padding: '4px 10px', borderRadius: '20px', background: 'var(--bg-card)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
              #{persona.genre}
            </span>
          )}
        </div>
      </div>

      {/* 백스토리 */}
      {persona.backstory && (
        <div
          style={{
            background: 'var(--bg-elev)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '24px',
          }}
        >
          <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-dim)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '12px' }}>
            백스토리
          </p>
          <p style={{ fontSize: '14px', color: 'var(--text-dim)', lineHeight: 1.7 }}>
            {persona.backstory}
          </p>
        </div>
      )}
    </div>
  )
}
