
import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';

export const TerminalComponent: React.FC = () => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);

    useEffect(() => {
        if (!terminalRef.current) return;

        const term = new Terminal({
            theme: {
                background: '#000000',
                foreground: '#cccccc',
                cursor: '#ffffff',
                selectionBackground: '#5c5c5c'
            },
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            cursorBlink: true,
            cursorStyle: 'block'
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        fitAddon.fit();
        xtermRef.current = term;

        // Simulated Shell
        let commandBuffer = '';
        const prompt = '\r\n\x1b[1;32madmin@gratech-nexus\x1b[0m:\x1b[1;34m~/project\x1b[0m$ ';

        term.write('Welcome to \x1b[1;35mGraTech Nexus Terminal\x1b[0m v2.5.0');
        term.write(prompt);

        term.onData(e => {
            switch (e) {
                case '\r': // Enter
                    term.write('\r\n');
                    handleCommand(commandBuffer.trim(), term);
                    commandBuffer = '';
                    break;
                case '\u007F': // Backspace
                    if (commandBuffer.length > 0) {
                        term.write('\b \b');
                        commandBuffer = commandBuffer.slice(0, -1);
                    }
                    break;
                default:
                    term.write(e);
                    commandBuffer += e;
            }
        });

        const handleResize = () => fitAddon.fit();
        window.addEventListener('resize', handleResize);

        return () => {
            term.dispose();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleCommand = (cmd: string, term: Terminal) => {
        const prompt = '\r\n\x1b[1;32madmin@gratech-nexus\x1b[0m:\x1b[1;34m~/project\x1b[0m$ ';
        
        if (!cmd) {
            term.write(prompt);
            return;
        }

        const args = cmd.split(' ');
        const command = args[0];

        switch (command) {
            case 'help':
                term.write('  Available commands:\r\n');
                term.write('    \x1b[36mstatus\x1b[0m    Check system status\r\n');
                term.write('    \x1b[36mclear\x1b[0m     Clear terminal\r\n');
                term.write('    \x1b[36mgit\x1b[0m       Git version control\r\n');
                term.write('    \x1b[36maz\x1b[0m        Azure CLI\r\n');
                term.write('    \x1b[36mls\x1b[0m        List directory\r\n');
                break;
            case 'clear':
                term.clear();
                break;
            case 'status':
                term.write('  System: \x1b[32mONLINE\x1b[0m\r\n');
                term.write('  Region: \x1b[33mEast US\x1b[0m\r\n');
                term.write('  Secure Score: \x1b[31m13%\x1b[0m (Critical)\r\n');
                break;
            case 'ls':
                term.write('  backend/  frontend/  README.md  docker-compose.yml\r\n');
                break;
            case 'git':
                if (args[1] === 'status') {
                    term.write('  On branch \x1b[35mmain\x1b[0m\r\n');
                    term.write('  Your branch is up to date with \'origin/main\'.\r\n');
                    term.write('  nothing to commit, working tree clean\r\n');
                } else {
                    term.write('  git version 2.34.1\r\n');
                }
                break;
            case 'az':
                if (args[1] === 'login') {
                    term.write('  To sign in, use a web browser to open the page https://microsoft.com/devicelogin and enter the code \x1b[1mGRATECH\x1b[0m to authenticate.\r\n');
                } else {
                    term.write('  Azure CLI 2.53.0\r\n');
                }
                break;
            default:
                term.write(`  Command not found: ${command}\r\n`);
        }
        
        if(command !== 'clear') term.write(prompt);
        else term.write('\x1b[1;32madmin@gratech-nexus\x1b[0m:\x1b[1;34m~/project\x1b[0m$ ');
    };

    return <div ref={terminalRef} style={{ width: '100%', height: '100%' }} />;
};
