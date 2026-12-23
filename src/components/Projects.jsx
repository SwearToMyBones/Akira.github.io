import { useEffect, useReducer, useRef } from 'react';
import abilities from '../assets/project-covers/1-cover.jpg';
import inventory from '../assets/project-covers/2-cover.jpg';
import shuffle from '../assets/project-covers/3-cover.jpg';
import targeting from '../assets/project-covers/4-cover.jpg';
import scenes from '../assets/project-covers/5-cover.jpg';
import './Projects.css';

const projects = [
  {
    title: 'UE5 技能系统', label: 'GAMEPLAY ABILITIES', category: 'UNREAL ENGINE / GAS',
    image: abilities, link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/Z0yzwHzqhiBILJk7DsocEENknqe',
  },
  {
    title: 'UE5 背包系统', label: 'INVENTORY', category: 'UNREAL ENGINE / INVENTORY',
    image: inventory, link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/HIr7wGWeIim2YgkV33FcjNsEnIe',
  },
  {
    title: '洗牌算法', label: 'SHUFFLE', category: 'ALGORITHM / SHUFFLE',
    image: shuffle, link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/D9hBw56Pjioc4ukcU7Mco7eHnrc',
  },
  {
    title: '第三人称锁定', label: 'TARGET LOCK', category: 'COMBAT / TARGETING',
    image: targeting, link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/Jf65wtlGsiRIKukPtjGcIxOenGb',
  },
  {
    title: '2D / 3D 场景切换', label: 'SCENE SWITCHING', category: 'UNITY / SCENE',
    image: scenes, link: 'https://bcnqk7n0fhvi.feishu.cn/wiki/CxApwr0A4iNVaAkxJqccplOInQc',
  },
];

const wrap = index => (index + projects.length) % projects.length;
const number = index => String(index + 1).padStart(2, '0');
const offsetFrom = (index, current) => wrap(index - current + 2) - 2;

function selectProject(state, action) {
  const current = action.index ?? wrap(state.current + action.step);
  if (current === state.current) return state;
  return { current, previous: state.current };
}

// The scale and the five buttons share a 565 × 635 coordinate system.
const scale = (
  <svg className="project-scale" viewBox="0 0 565 635" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <g transform="translate(-220 317.5)" stroke="currentColor">
      <circle r="340" opacity=".42" />
      <circle r="318" opacity=".24" />
      {Array.from({ length: 109 }, (_, i) => {
        const angle = i - 54;
        const major = angle !== 0 && angle % 10 === 0;
        return (
          <line key={angle} transform={`rotate(${angle})`} x1="315"
            x2={major ? 294 : angle % 5 === 0 ? 302 : 309}
            strokeWidth={major ? 2 : 1}
            opacity={major ? .8 : .38}
            stroke={Math.abs(angle) < 3 ? 'var(--dial-accent)' : undefined}
          />
        );
      })}
    </g>
    <path d="M115.66 263 A340 340 0 0 1 115.66 372" stroke="var(--dial-accent)" strokeWidth="4" />
  </svg>
);

function position(offset) {
  const angle = offset * Math.PI / 9;
  return {
    left: `${(340 * Math.cos(angle) - 220) / 565 * 100}%`,
    top: `${50 + 340 * Math.sin(angle) / 635 * 100}%`,
  };
}

export default function Projects() {
  const [{ current, previous }, select] = useReducer(selectProject, { current: 3, previous: 3 });
  const dial = useRef(null);
  const startY = useRef(null);
  const project = projects[current];

  useEffect(() => {
    const element = dial.current;
    let lastStep = -Infinity;
    function wheel(event) {
      if (event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      if (Math.abs(event.deltaY) <= 3 || event.timeStamp - lastStep < 310) return;
      lastStep = event.timeStamp;
      select({ step: Math.sign(event.deltaY) });
    }
    function keydown(event) {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      if (event.target.closest('header, input, textarea, select, [contenteditable]')) return;
      event.preventDefault();
      select({ step: event.key === 'ArrowDown' ? 1 : -1 });
    }
    element.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', keydown);
    return () => {
      element.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keydown);
    };
  }, []);

  function endSwipe(event) {
    if (startY.current === null) return;
    const delta = startY.current - event.changedTouches[0].clientY;
    startY.current = null;
    if (Math.abs(delta) > 30) select({ step: Math.sign(delta) });
  }

  return (
    <div className="projects-viewport">
      <div className="projects-stage">
        <div className="project-dial" ref={dial} role="group" aria-label="项目选择"
          onTouchStart={event => { startY.current = event.touches.length === 1 ? event.touches[0].clientY : null; }}
          onTouchEnd={endSwipe}
          onTouchCancel={() => { startY.current = null; }}
        >
          {scale}
          <span className="project-number" aria-hidden="true">{number(current)}</span>
          <div className="project-lock" aria-hidden="true">
            <span className="project-aim" />
            <div className="project-brackets" key={current}><i /><i /><i /><i /></div>
          </div>
          {projects.map((item, index) => {
            const offset = offsetFrom(index, current);
            // Items wrapping from one end to the other must not slide through the focus frame.
            const wraps = Math.abs(offset - offsetFrom(index, previous)) > 2;
            const active = offset === 0;
            return (
              <button key={item.link} type="button" className={wraps ? 'project-choice project-wrap' : 'project-choice'}
                style={position(offset)} aria-pressed={active} aria-label={item.title}
                onClick={() => select({ index })}
              >
                {active ? (
                  <span className="project-target">
                    <small>{item.label}</small>
                    <b>{item.title}</b>
                  </span>
                ) : (
                  <><span>{number(index)}</span><b>{item.title}</b></>
                )}
              </button>
            );
          })}
        </div>
        <a className="project-cover" href={project.link} target="_blank" rel="noopener noreferrer"
          aria-label={`阅读文档 · ${project.title}`}>
          {projects.map(item => (
            <img key={item.link} alt="" src={item.image} draggable={false} className={item === project ? 'selected' : ''} />
          ))}
          <div className="project-caption" aria-live="polite">
            <span>///&nbsp; {project.category}</span>
            <h3>{project.title}</h3>
            <span className="project-read">阅读文档 <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </div>
    </div>
  );
}
