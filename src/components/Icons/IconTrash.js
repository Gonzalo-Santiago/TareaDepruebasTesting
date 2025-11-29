import React from 'react';

export default function IconTrash(props) {
    return (
        React.createElement(
            'svg',
            Object.assign({ 'data-testid': 'icon-trash', width: 16, height: 16, viewBox: '0 0 24 24' }, props),
            React.createElement('rect', { width: '100%', height: '100%', fill: 'currentColor' })
        )
    );
}
