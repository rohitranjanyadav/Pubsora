import { useEffect, useState } from "react";
import { dummyGenerationData, PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  HistoryIcon,
  Loader2,
  Loader2Icon,
  TimerIcon,
  Wand2Icon,
  XIcon,
} from "lucide-react";

const AIComposer = () => {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("");
  const [generateImage, setGenerateImage] = useState(true);
  const [loading, setLoading] = useState(false);
  const [generations, setGenerations] = useState<any[]>([]);

  // Scheduling State
  const [activeScheduler, setActiveScheduler] = useState<any>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduling, setScheduling] = useState(false);

  const fetchGenerations = async () => {
    setGenerations(dummyGenerationData);
  };

  useEffect(() => {
    // fetchGenerations();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const handleSchedule = async () => {
    setScheduling(true);
    setTimeout(() => {
      setScheduling(false);
    }, 2000);
  };

  const tones = ["Professional", "Creative", "Funny", "Minimalist", "Excited"];

  return (
    <div>
      {/* Input Section */}
      <div>
        <h1>What should we create today?</h1>
        <div>
          <textarea
            placeholder="Share your idea..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <div>
            <button>
              <span>AI Image</span>
              <div>
                <span />
              </div>
            </button>
            <button onClick={handleGenerate} disabled={loading}>
              {loading ? (
                <>
                  <Loader2Icon />
                  <span>Generating</span>
                </>
              ) : (
                <>
                  Generate <ArrowRightIcon />
                </>
              )}
            </button>
          </div>
        </div>
        <div>
          {tones.map((t) => (
            <button key={t} onClick={() => setTone(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      {/* AI Generated Posts */}
      <div>
        <div>
          <div>
            <HistoryIcon />
            <h2>Recent Generations</h2>
          </div>

          <span>{generations.length} total</span>
        </div>

        <div>
          {generations.map((gen) => (
            <div key={gen._id}>
              <div>
                <div>
                  <span>{new Date(gen.createdAt).toLocaleString()}</span>
                  <span>{gen.tone}</span>
                </div>
              </div>
              <p>{gen.content}</p>
              {gen.mediaUrl && (
                <div>
                  <img src={gen.mediaUrl} alt="gen" />
                </div>
              )}

              <div>
                <button onClick={() => setActiveScheduler(gen)}>
                  Schedule Post
                </button>
              </div>
            </div>
          ))}

          {generations.length === 0 && (
            <div>
              <div>
                <Wand2Icon />
              </div>
              <p>No content generated yet</p>
            </div>
          )}
        </div>
      </div>
      {/* Scheduler Modal */}
      {activeScheduler && (
        <div className="fixed inset-0 min-h-screen z-50 flex items-center justify-center">
          <div>
            <div>
              <h3>Schedule Generations</h3>
              <button onClick={() => setActiveScheduler(null)}>
                <XIcon />
              </button>
            </div>
            <div>
              <div>
                <p>{activeScheduler.prompt}</p>
              </div>
              <div>
                <p>{activeScheduler.content}</p>
                {activeScheduler.mediaUrl && (
                  <img src={activeScheduler.mediaUrl} alt="preview" />
                )}
              </div>
            </div>

            <div>
              {/* Options */}
              <div>
                <label>Select Channels</label>
                <div>
                  {PLATFORMS.map((p) => {
                    const active = selectedPlatforms.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() =>
                          setSelectedPlatforms((prev) =>
                            prev.includes(p.id)
                              ? prev.filter((x) => x !== p.id)
                              : [...prev, p.id],
                          )
                        }
                      >
                        <p.icon />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div>
                  <CalendarIcon />
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                  />
                </div>
                <div>
                  <ClockIcon />
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button onClick={handleSchedule}>
              {scheduling ? <Loader2Icon /> : <TimerIcon />}Schedule Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIComposer;
