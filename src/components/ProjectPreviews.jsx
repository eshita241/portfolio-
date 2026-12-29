import React, { useState } from 'react';
import { LuCar, LuFactory, LuMessagesSquare } from 'react-icons/lu';

function PreviewFrame({ kind, title, icon: Icon, children }) {
  return (
    <figure className={`project-preview project-preview--${kind}`} aria-label={title}>
      <figcaption className="preview-header">
        <span className="preview-icon"><Icon aria-hidden="true" /></span>
        <span>{title}</span>
        <span className="preview-label">Demo</span>
      </figcaption>
      {children}
    </figure>
  );
}

export function ProductionPreview() {
  const [overCapacity, setOverCapacity] = useState(false);
  const units = overCapacity ? 112 : 72;

  return (
    <PreviewFrame kind="production" title="Production entry" icon={LuFactory}>
      <div className="production-sample">
        <div className="production-sample-heading">
          <div><span>SKU</span><strong>Sample batch</strong></div>
          <div><span>Planned output</span><strong>{units} / 100 units</strong></div>
        </div>
        <div className="capacity-meter" aria-hidden="true" data-warning={overCapacity}>
          <div style={{ width: `${Math.min(units, 100)}%` }} />
        </div>
        <p className="capacity-status" data-warning={overCapacity} role="status">
          {overCapacity ? 'Capacity warning · 12 units over' : 'Within capacity · 28 units available'}
        </p>
      </div>
      <div className="preview-actions">
        <button type="button" onClick={() => setOverCapacity((current) => !current)}>
          {overCapacity ? 'Reset sample' : 'Try an over-capacity entry'}
        </button>
      </div>
    </PreviewFrame>
  );
}

export function ChatPreview() {
  const [connected, setConnected] = useState(false);

  return (
    <PreviewFrame kind="chat" title="TCP chat exchange" icon={LuMessagesSquare}>
      <div className="chat-sample" role="status">
        <p className="chat-sample-status"><span aria-hidden="true" />{connected ? 'One client connected' : 'Listening for one IPv4 client'}</p>
        {connected ? (
          <>
            <p className="chat-message"><span>Client → Server</span><strong>Hello, server.</strong></p>
            <p className="chat-message chat-message--reply"><span>Server → Client</span><strong>Hello, client.</strong></p>
          </>
        ) : (
          <p className="chat-sample-idle">Waiting for a connection…</p>
        )}
      </div>
      <div className="preview-actions">
        <button type="button" onClick={() => setConnected((current) => !current)}>
          {connected ? 'Reset exchange' : 'Play sample exchange'}
        </button>
      </div>
    </PreviewFrame>
  );
}

export function RidePreview() {
  const [booked, setBooked] = useState(false);

  return (
    <PreviewFrame kind="ride" title="Campus ride preview" icon={LuCar}>
      <svg className="ride-map" viewBox="0 0 390 125" aria-hidden="true">
        <path className="ride-map-block" d="M0 0H129L113 45H0ZM151 0H390V33L138 53ZM0 68L119 65L140 125H0ZM165 73L390 53V125H184Z" />
        <path className="ride-map-road" d="M-10 58L400 38M141-10L122 43Q119 52 127 72L148 135M261-10L275 50L296 135" />
        <path className="ride-map-route" d="M57 84H108Q123 84 127 70L130 62Q133 53 145 53L264 45Q280 45 283 58L287 73Q289 83 299 83H331" />
        <circle className="ride-map-pin" cx="57" cy="84" r="6" />
        <circle className="ride-map-pin" cx="331" cy="83" r="6" />
        <g className="ride-map-car" data-booked={booked}>
          <circle cx="0" cy="0" r="15" />
          <path d="M-8 3V0L-5-5H5L8 0V3ZM-7 3V6M7 3V6M-7 0H7" />
        </g>
      </svg>
      <div className="ride-preview-status" role="status">
        <strong>Campus → Station</strong>
        <span>{booked ? 'Sample ride booked' : '1 seat available'}</span>
      </div>
      <div className="preview-actions">
        <button type="button" onClick={() => setBooked((current) => !current)}>
          {booked ? 'Reset ride' : 'Try sample booking'}
        </button>
      </div>
    </PreviewFrame>
  );
}
