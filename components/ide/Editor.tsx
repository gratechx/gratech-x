
import React, { useEffect } from 'react';
import MonacoEditor, { useMonaco } from '@monaco-editor/react';

interface EditorProps {
    language: string;
    content: string;
}

export const Editor: React.FC<EditorProps> = ({ language, content }) => {
    const monaco = useMonaco();

    useEffect(() => {
        if (monaco) {
            monaco.editor.defineTheme('gratech-dark', {
                base: 'vs-dark',
                inherit: true,
                rules: [
                    { token: 'comment', foreground: '6272a4' },
                    { token: 'keyword', foreground: 'ff79c6' },
                    { token: 'string', foreground: 'f1fa8c' },
                    { token: 'number', foreground: 'bd93f9' },
                    { token: 'type', foreground: '8be9fd' },
                ],
                colors: {
                    'editor.background': '#1e1e1e',
                    'editor.foreground': '#f8f8f2',
                    'editorCursor.foreground': '#f8f8f0',
                    'editor.lineHighlightBackground': '#44475a',
                    'editor.selectionBackground': '#44475a',
                }
            });
            monaco.editor.setTheme('gratech-dark');
        }
    }, [monaco]);

    return (
        <MonacoEditor
            height="100%"
            language={language}
            value={content}
            theme="gratech-dark"
            options={{
                minimap: { enabled: true },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 16 }
            }}
        />
    );
};
