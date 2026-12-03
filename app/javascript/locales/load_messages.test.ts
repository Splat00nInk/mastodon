import { loadLocaleMessages } from './load_messages';

describe('loadLocaleMessages', () => {
  const key = 'notifications.show_server_announcements';
  const upstream = () => Promise.resolve({ default: { [key]: '공식 번역' } });
  const glitch = () => Promise.resolve({ default: { [key]: '글리치 번역' } });

  it('fills missing Korean messages and gives upstream and flavour translations precedence', async () => {
    expect((await loadLocaleMessages('ko'))[key]).toBe('서버 공지사항 보기');
    expect((await loadLocaleMessages('ko', upstream))[key]).toBe('공식 번역');
    expect((await loadLocaleMessages('ko', upstream, glitch))[key]).toBe(
      '글리치 번역',
    );
  });

  it('only includes the local supplement for Korean', async () => {
    expect(await loadLocaleMessages('en')).toEqual({});
  });
});
