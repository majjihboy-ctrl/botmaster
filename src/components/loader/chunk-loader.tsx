import React from 'react';
import './chunk-loader.scss';

type TChunkLoader = {
    message?: string;
    // 'fullscreen' covers the whole screen (app boot / connecting).
    // 'panel' covers only the area below the header + tab bar, so tabs stay clickable.
    variant?: 'fullscreen' | 'panel';
    // When set, the spinner is replaced by this message and a Retry button.
    error?: string;
    onRetry?: () => void;
};

// One loader for the whole app. Plain CSS only (no video), so it costs nothing to download
// and matches the ring splash shown before the app mounts.
export default function ChunkLoader({ message, variant = 'fullscreen', error, onRetry }: TChunkLoader) {
    return (
        <div className={`chunk-loader chunk-loader--${variant}`} role={error ? 'alert' : 'status'}>
            <div className='chunk-loader__shade' />
            <div className='chunk-loader__content'>
                <div className='chunk-loader__brand'>BOTMASTER</div>
                {error ? (
                    <>
                        <div className='chunk-loader__message chunk-loader__message--error'>{error}</div>
                        {onRetry ? (
                            <button type='button' className='chunk-loader__retry' onClick={onRetry}>
                                Retry
                            </button>
                        ) : null}
                    </>
                ) : (
                    <>
                        {message ? <div className='chunk-loader__message'>{message}</div> : null}
                        <div className='chunk-loader__track' aria-hidden='true' />
                    </>
                )}
            </div>
        </div>
    );
}
