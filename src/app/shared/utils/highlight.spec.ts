import { CODE_SAMPLES } from '../../core/data/profile.data';
import { highlight } from './highlight';

describe('highlight', () => {
  const colored = (code: string) => highlight(code).filter((t) => t.type).map((t) => [t.type, t.text]);

  it('gives back the exact input text', () => {
    for (const sample of CODE_SAMPLES) {
      expect(highlight(sample.code).map((t) => t.text).join('')).toBe(sample.code);
    }
  });

  it('colors C# attributes, strings, keywords, types, calls and comments', () => {
    expect(colored(`[HttpGet("visits")] public Task<VisitDto> Get() // done`)).toEqual([
      ['tok-attr', 'HttpGet'],
      ['tok-string', '"visits"'],
      ['tok-keyword', 'public'],
      ['tok-type', 'Task'],
      ['tok-type', 'VisitDto'],
      ['tok-fn', 'Get'],
      ['tok-comment', '// done'],
    ]);
  });

  it('colors JavaScript calls and keywords', () => {
    expect(colored(`const vm = this; $http.get('/api')`)).toEqual([
      ['tok-keyword', 'const'],
      ['tok-keyword', 'this'],
      ['tok-fn', 'get'],
      ['tok-string', "'/api'"],
    ]);
  });

  it('does not color keywords inside strings or comments', () => {
    expect(colored(`'return this' // const x`)).toEqual([
      ['tok-string', "'return this'"],
      ['tok-comment', '// const x'],
    ]);
  });
});
