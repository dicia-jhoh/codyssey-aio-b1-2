-- 책갈피(독서 기록) — Supabase 스키마 + RLS 정책 + 예시 데이터
-- 실행: Supabase 대시보드 → SQL Editor → New query → 이 파일 전체 붙여넣기 → Run
-- 여러 번 실행해도 안전하도록(idempotent) 작성했다.

-- 1) 테이블 -------------------------------------------------------------
create table if not exists public.books (
  id          bigint generated always as identity primary key,
  title       text        not null check (char_length(btrim(title)) between 1 and 100),
  author      text        not null check (char_length(btrim(author)) between 1 and 50),
  status      text        not null default 'wish' check (status in ('wish', 'reading', 'done')),
  rating      smallint    not null default 0 check (rating between 0 and 5),
  memo        text        not null default '' check (char_length(memo) <= 1000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  -- 화면 검증(validateBook)과 같은 규칙: 다 읽은 책은 별점 1~5
  constraint books_done_needs_rating check (status <> 'done' or rating between 1 and 5)
);

-- 수정 시각은 서버가 찍는다(브라우저 시계를 믿지 않는다).
create or replace function public.books_touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists books_touch_updated_at on public.books;
create trigger books_touch_updated_at
  before update on public.books
  for each row execute function public.books_touch_updated_at();

-- 2) RLS(Row Level Security) ---------------------------------------------
-- Supabase 는 브라우저에 anon key 를 그대로 싣는다. 이 키는 「공개」 키라서,
-- 실제 접근 범위는 키가 아니라 아래 정책이 정한다.
alter table public.books enable row level security;

-- ⚠ 학습용 공개 정책: 로그인 없이(anon) 누구나 읽기·쓰기·수정·삭제할 수 있다.
--   보안상 의미 — 배포 URL 을 아는 사람(그리고 번들에서 anon key 를 꺼낸 사람)은
--   누구든 모든 행을 바꾸거나 지울 수 있다. 과제 범위(인증 없음)에서 CRUD 를 보이기
--   위한 선택이며, 개인정보·중요 데이터를 넣으면 안 된다.
--   더 안전하게 하려면 아래 「인증 버전」으로 바꾼다(보너스 3, Auth 필요).
drop policy if exists "books anon select" on public.books;
drop policy if exists "books anon insert" on public.books;
drop policy if exists "books anon update" on public.books;
drop policy if exists "books anon delete" on public.books;

create policy "books anon select" on public.books for select to anon, authenticated using (true);
create policy "books anon insert" on public.books for insert to anon, authenticated with check (true);
create policy "books anon update" on public.books for update to anon, authenticated using (true) with check (true);
create policy "books anon delete" on public.books for delete to anon, authenticated using (true);

-- 테이블 권한(새 프로젝트는 기본 부여지만, 꺼 둔 프로젝트에서도 동작하도록 명시)
grant select, insert, update, delete on public.books to anon, authenticated;

-- [인증 버전 — 지금은 쓰지 않음] 로그인한 사람이 자기 행만 다루게 하려면:
--   alter table public.books add column user_id uuid default auth.uid() references auth.users;
--   위 4개 정책을 지우고
--   create policy "own rows" on public.books for all to authenticated
--     using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 3) 예시 데이터(테이블이 비어 있을 때만) ---------------------------------
insert into public.books (title, author, status, rating, memo)
select * from (values
  ('어린 왕자',     '앙투안 드 생텍쥐페리', 'done',    5, '가장 중요한 것은 눈에 보이지 않는다.'),
  ('데미안',        '헤르만 헤세',          'reading', 0, '새는 알에서 나오려고 투쟁한다.'),
  ('코스모스',      '칼 세이건',            'wish',    0, ''),
  ('이기적 유전자', '리처드 도킨스',        'done',    4, '유전자의 눈으로 본 진화.')
) as seed(title, author, status, rating, memo)
where not exists (select 1 from public.books);
