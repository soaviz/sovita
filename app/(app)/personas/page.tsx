import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ELEMENT_LIST } from '@/lib/validations/persona'

export default async function PersonasPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: personas } = await supabase
    .from('personas')
    .select('id, name, slug, tagline, element_code, mbti, genre, avatar_url')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  const s = {
    page: {
      padding: '40px 32px',
      fontFamily: 'var(--font-display)',
      color: 'var(--text)',
    } as React.CSSProperties,
  }

  return (
    <div style={s.page}>
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em' }}>페르소나</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '4px' }}>
            {personas?.length ?? 0}개의 AI 캐릭터
          </p>
        </div>
        <Link
          href="/personas/new"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '9px 16px', borderRadius: 'var(--radius)',
            background: 'var(--accent)', color: '#fff',
            fontSize: '13px', fontWeight: 600,
            textDecoration: 'none', transition: 'opacity 0.15s',
          }}
        >
          + 새 페르소나
        </Link>
      </div>

      {/* 빈 상태 */}
      {(!personas || personas.length === 0) && (
        <div
          style={{
            textAlign: 'center', padding: '80px 32px',
            border: '1px dashed var(--border)', borderRadius: 'var(--radius)',
            color: 'var(--text-dim)',
          }}
        >
          <p style={{ fontSize: '32px', marginBottom: '12px' }}>◎</p>
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', marginBottom: '6px' }}>
            아직 페르소나가 없습니다
          </p>
          <p style={{ fontSize: '13px', marginBottom: '24px' }}>
            AI 캐릭터를 만들어 콘텐츠 제작을 시작해 보세요.
          </p>
          <Link
            href="/personas/new"
            style={{
              padding: '10px 20px', borderRadius: 'var(--radius)',
              background: 'var(--accent)', color: '#fff',
              fontSize: '13px', fontWeight: 600, textDecoration: 'none',
            }}
          >
            첫 페르소나 만들기
          </Link>
        </div>
      )}

      {/* 목록 */}
      {personas && personas.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {personas.map(p => {
            const element = ELEMENT_LIST.find(e => e.code === p.element_code)
            return (
              <Link
                key={p.id}
                href={`/personas/${p.id}`}
                style={{
                  display: 'flex', flexDirection: 'column', gap: '14px',
                  padding: '20px',
                  background: 'var(--bg-elev)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', textDecoration: 'none',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                {/* 아바타 + 이름 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                      background: element ? `${element.color}22` : 'var(--bg-card)',
                      border: `2px solid ${element?.color ?? 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '18px',
                    }}
                  >
                    {p.avatar_url
                      ? <img src={p.avatar_url} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                      : (element?.label.split(' ')[0] ?? '◎')
                    }
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>{p.name}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>@{p.slug}</p>
                  </div>
                </div>

                {/* 태그라인 */}
                {p.tagline && (
                  <p style={{ fontSize: '13px', color: 'var(--text-dim)', lineHeight: 1.5 }}>
                    {p.tagline}
                  </p>
                )}

                {/* 뱃지 */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {p.mbti && (
                    <span style={{ fontSize: '11px', padding: '2px 7px', borderRadius: '20px', background: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 }}>
                      {p.mbti}
                    </span>
                  )}
                  {element && (
                    <span style={{ fontSize: '11px', padding: '2px 7px', borderRadius: '20px', background: `${element.color}18`, color: element.color, fontWeight: 600 }}>
                      {element.label}
                    </span>
                  )}
                  {p.genre && (
                    <span style={{ fontSize: '11px', padding: '2px 7px', borderRadius: '20px', background: 'var(--bg-card)', color: 'var(--text-dim)', border: '1px solid var(--border)' }}>
                      #{p.genre}
                    </span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
