import React from 'react';
import { useSelector } from 'react-redux';

function Valve({ state }) {
  return (
    <div className={`px-3 py-1 rounded ${state === 'open' ? 'bg-green-300' : 'bg-gray-300'}`}>
      Valve: {state}
    </div>
  );
}

function Tank({ name, level }) {
  return (
    <div className="border rounded p-3 bg-white">
      <div className="font-semibold">{name}</div>
      <div>Level: {level ?? '—'}</div>
    </div>
  );
}

function Pump({ state }) {
  return <div className={`px-3 py-1 rounded ${state === 'on' ? 'bg-yellow-300' : 'bg-gray-300'}`}>Pump: {state}</div>;
}

export default function BlocksView() {
  const deviceStates = useSelector((s) => s.websocket.deviceStates || {});
  const blocks = deviceStates.blocks || {};

  const renderBlock = (id) => {
    const b = blocks[id] || {};
    return (
      <div key={id} className="p-4 bg-gray-50 rounded shadow">
        <h3 className="text-lg font-bold">Block {id}</h3>
        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <div className="font-medium mb-2">Tanks</div>
            <div className="space-y-2">
              {(b.tanks || []).map((t, i) => (
                <Tank key={i} name={t.name || `T${i+1}`} level={t.level} />
              ))}
            </div>
          </div>
          <div>
            <div className="font-medium mb-2">Valves & Pump</div>
            <div className="space-y-2">
              {(b.valves || []).map((v, i) => (
                <Valve key={i} state={v.state || 'closed'} />
              ))}
              <Pump state={b.pump?.state || 'off'} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mt-6 grid grid-cols-1 gap-4">
      {['A','B'].map((id) => renderBlock(id))}
    </div>
  );
}
