import { Plus, GripVertical, Video, FileText, ClipboardCheck, Sparkles } from 'lucide-react';
import PageHeader from '../components/common/PageHeader.jsx';
import Badge from '../components/common/Badge.jsx';
import { curriculum } from '../data/mockData.js';

export default function CourseBuilder() {
  return (
    <>
      <PageHeader eyebrow="Visual Builder" title="Course Builder" description="Build modules, lessons, quizzes and certificate rules with a structured creator workflow." action={<div className="buttonGroup"><button className="ghostBtn">Preview</button><button className="primaryBtn">Publish Course</button></div>} />
      <div className="builderGrid">
        <aside className="builderPanel">
          <div className="panelHeader"><h3>Curriculum</h3><button className="iconBtn"><Plus size={16}/></button></div>
          {curriculum.map((module, index) => <div className="moduleBlock" key={module.module}><div className="moduleTitle"><GripVertical size={16}/><strong>Module {index + 1}: {module.module}</strong></div>{module.lessons.map((lesson) => <div className="lessonItem" key={lesson}><FileText size={15}/><span>{lesson}</span></div>)}</div>)}
        </aside>
        <section className="editorPanel">
          <div className="editorHero"><Badge type="info">Lesson Editor</Badge><h2>Data Pipelines Overview</h2><p>Explain core pipeline stages including ingestion, transformation, validation, and loading.</p></div>
          <div className="formGrid"><label>Lesson Title<input defaultValue="Data Pipelines Overview" /></label><label>Lesson Type<select defaultValue="Video"><option>Video</option><option>Text</option><option>PDF</option><option>Quiz</option></select></label><label>Estimated Duration<input defaultValue="18 minutes" /></label><label>Publish Status<select defaultValue="Published"><option>Draft</option><option>Published</option></select></label></div>
          <label className="fullLabel">Video URL<input defaultValue="https://vimeo.com/course/data-pipelines-overview" /></label>
          <label className="fullLabel">Lesson Content<textarea rows="8" defaultValue="In this lesson, learners understand how modern data pipelines collect raw events, validate data quality, transform records, and deliver trusted datasets to analytics and operational systems." /></label>
          <div className="aiBox"><Sparkles size={18}/><div><strong>AI Suggestion</strong><p>Add a practical pipeline diagram and a short knowledge check about batch vs streaming processing.</p></div><button className="ghostBtn">Apply</button></div>
        </section>
        <aside className="settingsPanel">
          <h3>Course Settings</h3>
          <label>Category<select><option>Data Engineering</option><option>Frontend</option><option>AI</option></select></label>
          <label>Difficulty<select><option>Intermediate</option><option>Beginner</option><option>Advanced</option></select></label>
          <label>Certificate<select><option>Enabled</option><option>Disabled</option></select></label>
          <label>Passing Score<input defaultValue="80%" /></label>
          <label>Visibility<select><option>Public</option><option>Private</option></select></label>
          <button className="primaryBtn fullBtn"><Video size={16}/> Save Draft</button>
          <button className="ghostBtn fullBtn"><ClipboardCheck size={16}/> Add Quiz</button>
        </aside>
      </div>
    </>
  );
}
