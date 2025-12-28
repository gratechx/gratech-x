
import React, { useState } from 'react';
import { ChevronRight, ChevronDown, FileCode, Folder, FolderOpen, FileJson } from 'lucide-react';

interface FileNode {
    id: string;
    name: string;
    type: 'file' | 'folder';
    children?: FileNode[];
    language?: string;
    content?: string;
}

const INITIAL_FILES: FileNode[] = [
    {
        id: 'backend',
        name: 'backend',
        type: 'folder',
        children: [
            { id: 'main.py', name: 'main.py', type: 'file', language: 'python', content: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/")\ndef read_root():\n    return {"Hello": "World"}' },
            { id: 'requirements.txt', name: 'requirements.txt', type: 'file', language: 'plaintext', content: 'fastapi\nuvicorn' }
        ]
    },
    {
        id: 'frontend',
        name: 'frontend',
        type: 'folder',
        children: [
            { id: 'src', name: 'src', type: 'folder', children: [
                { id: 'App.tsx', name: 'App.tsx', type: 'file', language: 'typescript', content: 'import React from "react";\n\nexport default function App() {\n  return <h1>Hello Nexus</h1>;\n}' }
            ]},
            { id: 'package.json', name: 'package.json', type: 'file', language: 'json', content: '{\n  "name": "gratech-frontend",\n  "version": "1.0.0"\n}' }
        ]
    },
    { id: 'docker-compose.yml', name: 'docker-compose.yml', type: 'file', language: 'yaml', content: 'services:\n  web:\n    build: .\n    ports:\n      - "8000:8000"' }
];

interface FileExplorerProps {
    onFileSelect: (file: any) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ onFileSelect }) => {
    return (
        <div className="text-sm font-sans select-none">
            <div className="pl-2 pt-2">
                {INITIAL_FILES.map(node => (
                    <TreeNode key={node.id} node={node} level={0} onSelect={onFileSelect} />
                ))}
            </div>
        </div>
    );
};

const TreeNode: React.FC<{ node: FileNode, level: number, onSelect: (f:any) => void }> = ({ node, level, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleClick = () => {
        if (node.type === 'folder') {
            setIsOpen(!isOpen);
        } else {
            onSelect(node);
        }
    };

    const getIcon = () => {
        if (node.type === 'folder') return isOpen ? <FolderOpen size={14} className="text-indigo-400" /> : <Folder size={14} className="text-indigo-300" />;
        if (node.name.endsWith('.tsx') || node.name.endsWith('.ts')) return <FileCode size={14} className="text-blue-400" />;
        if (node.name.endsWith('.py')) return <FileCode size={14} className="text-yellow-400" />;
        if (node.name.endsWith('.json')) return <FileJson size={14} className="text-green-400" />;
        return <FileCode size={14} className="text-gray-400" />;
    };

    return (
        <div>
            <div 
                onClick={handleClick}
                className="flex items-center gap-1.5 py-1 hover:bg-[#2a2d2e] cursor-pointer text-[#cccccc]"
                style={{ paddingLeft: `${level * 12 + 8}px` }}
            >
                {node.type === 'folder' && (
                    <span className="text-gray-500">
                        {isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    </span>
                )}
                {getIcon()}
                <span className="truncate">{node.name}</span>
            </div>
            {isOpen && node.children && (
                <div>
                    {node.children.map(child => (
                        <TreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} />
                    ))}
                </div>
            )}
        </div>
    );
};
