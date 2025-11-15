import { useState } from 'react';
import RichTextEditor from '../RichTextEditor';

export default function RichTextEditorExample() {
  const [content, setContent] = useState('<p>Start writing your post here...</p>');

  return (
    <div className="max-w-3xl p-4">
      <RichTextEditor content={content} onChange={setContent} />
    </div>
  );
}
