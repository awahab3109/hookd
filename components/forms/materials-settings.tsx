'use client';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MATERIALS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

const VP_EXTRACTED = [
  { vp: 'Replace 2 BDR headcount with AI-driven intent pipeline', type: 'Value prop' },
  { vp: 'First qualified leads in 15 minutes of setup', type: 'Proof point' },
  { vp: '8× higher conversion rate for both-signal leads', type: 'Data point' },
  { vp: 'Zero paid ads required — 300+ leads/month organically', type: 'Outcome' },
  { vp: 'Intent + content signals combined = unique hookd advantage', type: 'Differentiator' },
];

export function MaterialsSettings() {
  const { toast } = useToast();

  return (
    <div className="space-y-3">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Uploaded sales materials</CardTitle>
            <div className="text-[11px] text-[#7A9488] mt-[2px]">AI uses these to generate Cast hooks and Reach openers</div>
          </div>
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
            onClick={() => toast('Upload dialog...')}>+ Upload</Button>
        </CardHeader>

        <div className="space-y-[6px]">
          {MATERIALS.map((m) => (
            <div key={m.name} className="flex items-center gap-3 p-[10px] rounded-[8px]"
              style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <span className="text-[20px]">📄</span>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium truncate">{m.name}</div>
                <div className="text-[10px] text-[#7A9488]">{m.type} · {m.size} · Uploaded {m.uploaded}</div>
              </div>
              {m.processed && (
                <span className="text-[10px] font-bold px-[6px] py-[2px] rounded-full"
                  style={{ background: 'rgba(46,158,107,.12)', color: '#2E9E6B', border: '1px solid rgba(46,158,107,.25)' }}>
                  ✓ Processed
                </span>
              )}
              <Button variant="destructive" size="xs" onClick={() => toast(`Removed ${m.name}`)}>✕</Button>
            </div>
          ))}

          {/* Upload dropzone */}
          <div
            className="border-2 border-dashed rounded-[10px] p-5 text-center cursor-pointer transition-all"
            style={{ borderColor: 'rgba(46,158,107,.3)', background: '#164d3b' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = '#F0A500'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(46,158,107,.3)'; }}
            onClick={() => toast('✓ File uploaded — AI extracting key messaging…')}
          >
            <div className="text-[24px] mb-2">📄</div>
            <div className="text-[13px] font-semibold mb-1">Drop files here or click to upload</div>
            <div className="text-[11px] text-[#7A9488]">PDF, PPTX, DOCX, TXT — pitch decks, case studies, one-pagers, feature sheets</div>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle className="mb-[10px]">What AI extracted</CardTitle>
        <div className="text-[11px] text-[#7A9488] mb-[10px]">
          These are the value propositions, proof points and differentiators AI found in your materials. Edit or add to improve hook quality.
        </div>
        <div className="space-y-[6px]">
          {VP_EXTRACTED.map((item) => (
            <div key={item.vp} className="flex items-start gap-2 p-[10px] rounded-[8px]"
              style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <span className="text-[10px] font-bold px-[6px] py-[2px] rounded-full flex-shrink-0 mt-[1px]"
                style={{ background: 'rgba(74,173,184,.12)', color: '#4AADB8', border: '1px solid rgba(74,173,184,.25)' }}>
                {item.type}
              </span>
              <span className="text-[12px] text-[#B8CEC5] flex-1">{item.vp}</span>
              <Button variant="outline" size="xs" className="text-[#7A9488] border-[rgba(46,158,107,.18)] bg-transparent flex-shrink-0"
                onClick={() => toast('Editing...')}>Edit</Button>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" className="mt-[10px] text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
          onClick={() => toast('✓ Saved — AI regenerating hooks with updated context')}>
          Save & regenerate
        </Button>
      </Card>
    </div>
  );
}
