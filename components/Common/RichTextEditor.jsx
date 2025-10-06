import React, { useState, useRef, useEffect } from 'react';
import { Typography, IconButton } from '@material-tailwind/react';
import { FormatBold, Link, EmojiEmotions } from '@mui/icons-material';

const RichTextEditor = ({ 
    value, 
    onChange, 
    label = "Message", 
    error = false, 
    rows = 6,
    placeholder = "Type your message..."
}) => {
    const editorRef = useRef(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [selection, setSelection] = useState(null);

    // Common emojis
    const commonEmojis = [
        '😊', '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂',
        '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝',
        '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '👍', '👎', '👏', '🙌',
        '💪', '❤️', '💙', '💚', '💛', '🧡', '💜', '🖤', '🤍', '🤎', '💔', '❣️',
        '🚘', '🚗', '💵', '💲', '💸', '💰', '🪙'
    ];

    useEffect(() => {
        if (editorRef.current && value !== editorRef.current.innerHTML) {
            editorRef.current.innerHTML = value || '';
        }
    }, [value]);

    const handleInput = () => {
        if (editorRef.current) {
            onChange(editorRef.current.innerHTML);
        }
    };

    const saveSelection = () => {
        const sel = window.getSelection();
        if (sel.getRangeAt && sel.rangeCount) {
            setSelection(sel.getRangeAt(0));
        }
    };

    const restoreSelection = () => {
        if (selection) {
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(selection);
        }
    };

    const formatText = (command, value = null) => {
        if (!editorRef.current) return;
        
        restoreSelection();
        
        // Execute the command
        document.execCommand(command, false, value);
        
        editorRef.current.focus();
        handleInput();
        
        // Force a repaint by triggering a layout recalculation
        setTimeout(() => {
            if (editorRef.current) {
                editorRef.current.style.transform = 'translateZ(0)';
                setTimeout(() => {
                    if (editorRef.current) {
                        editorRef.current.style.transform = '';
                    }
                }, 0);
            }
        }, 0);
    };

    const insertLink = () => {
        restoreSelection();
        const url = prompt('Enter the URL:');
        if (url) {
            // Add protocol if not present
            let formattedUrl = url.trim();
            if (formattedUrl && !formattedUrl.match(/^https?:\/\//)) {
                formattedUrl = 'https://' + formattedUrl;
            }
            
            document.execCommand('createLink', false, formattedUrl);
            editorRef.current.focus();
            handleInput();
        }
    };

    const insertEmoji = (emoji) => {
        restoreSelection();
        document.execCommand('insertText', false, emoji);
        setShowEmojiPicker(false);
        editorRef.current.focus();
        handleInput();
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
        handleInput();
    };

    return (
        <div className="w-full">
            <div className="mb-2">
                <Typography variant="small" className="font-medium">
                    {label}
                </Typography>
            </div>
            
            {/* Toolbar */}
            <div className="border border-gray-300 rounded-t-md bg-gray-50 p-2 flex items-center gap-1">
                <IconButton
                    size="sm"
                    variant="text"
                    className="h-8 w-8"
                    onClick={() => formatText('bold')}
                    title="Bold"
                >
                    <FormatBold className="h-4 w-4" />
                </IconButton>
                
                <IconButton
                    size="sm"
                    variant="text"
                    className="h-8 w-8"
                    onClick={insertLink}
                    title="Insert Link"
                >
                    <Link className="h-4 w-4" />
                </IconButton>
                
                <div className="relative">
                    <IconButton
                        size="sm"
                        variant="text"
                        className="h-8 w-8"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        title="Insert Emoji"
                    >
                        <EmojiEmotions className="h-4 w-4" />
                    </IconButton>
                    
                    {showEmojiPicker && (
                        <div className="absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg p-2 w-64 max-h-48 overflow-y-auto">
                            <div className="grid grid-cols-8 gap-1">
                                {commonEmojis.map((emoji, index) => (
                                    <button
                                        key={index}
                                        className="p-1 hover:bg-gray-100 rounded text-lg"
                                        onClick={() => insertEmoji(emoji)}
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Editor */}
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                onMouseUp={saveSelection}
                onKeyUp={saveSelection}
                onPaste={handlePaste}
                onBlur={() => setShowEmojiPicker(false)}
                className={`
                    w-full p-3 border border-t-0 border-gray-300 rounded-b-md
                    min-h-[${rows * 1.5}rem] max-h-48 overflow-y-auto
                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                    ${error ? 'border-red-500' : ''}
                `}
                style={{
                    minHeight: `${rows * 1.5}rem`,
                }}
                suppressContentEditableWarning={true}
                data-placeholder={placeholder}
            />
            
            <style jsx global>{`
                [contenteditable]:empty:before {
                    content: attr(data-placeholder);
                    color: #9ca3af;
                    pointer-events: none;
                }
                [contenteditable] a {
                    color: #3b82f6;
                    text-decoration: underline;
                }
                [contenteditable] strong,
                [contenteditable] b {
                    font-weight: 700 !important;
                    display: inline !important;
                }
                [contenteditable] {
                    font-family: inherit;
                    font-weight: normal;
                }
                /* Ensure bold elements are properly displayed */
                div[contenteditable="true"] strong,
                div[contenteditable="true"] b {
                    font-weight: 700 !important;
                }
            `}</style>
        </div>
    );
};

export default RichTextEditor; 