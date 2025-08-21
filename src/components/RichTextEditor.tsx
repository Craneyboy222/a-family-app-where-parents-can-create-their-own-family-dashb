import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

export const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(
    EditorState.createEmpty()
  );

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const content = editorState.getCurrentContent();
    console.log('Content:', convertToRaw(content));
  };

  return (
    <div className="border rounded-lg p-4">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        plugins={[toolbarPlugin]}
        production-ready="Write here..."
        ariaLabel="Rich text editor"
      />
      <button
        onClick={saveContent}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Save
      </button>
    </div>
  );
};

export default RichTextEditor;