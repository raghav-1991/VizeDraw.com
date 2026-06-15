"use client";

export default function DemoForm() {
  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    fontSize: "0.875rem",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: "10px",
    color: "#ffffff",
    outline: "none",
    transition: "border-color 0.15s, background 0.15s",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.7rem",
    fontWeight: "600" as const,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    marginBottom: "6px",
    color: "rgba(255,255,255,0.45)",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(15,118,110,0.50)";
    e.currentTarget.style.background = "rgba(15,118,110,0.06)";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
  };

  return (
    <div
      id="demo"
      className="rounded-2xl p-7"
      style={{
        background: "linear-gradient(140deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        border: "1px solid rgba(255,255,255,0.09)",
        backdropFilter: "blur(16px)",
      }}
    >
      <h3 className="text-lg font-bold text-white mb-1.5">Request a demo</h3>
      <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>
        See VizeDraw in your workflow. We&apos;ll walk through how it fits your specific drawing process.
      </p>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label style={labelStyle}>First name</label>
            <input
              type="text"
              placeholder="Jane"
              style={inputStyle}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
          <div>
            <label style={labelStyle}>Last name</label>
            <input
              type="text"
              placeholder="Smith"
              style={inputStyle}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
        </div>
        <div>
          <label style={labelStyle}>Work email</label>
          <input
            type="email"
            placeholder="jane@yourcompany.com"
            style={inputStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={labelStyle}>Company</label>
          <input
            type="text"
            placeholder="Your company name"
            style={inputStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={labelStyle}>Industry</label>
          <select
            style={{ ...inputStyle, cursor: "pointer" }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            <option value="" style={{ background: "#0A1628" }}>Select your industry</option>
            <option value="construction" style={{ background: "#0A1628" }}>Construction</option>
            <option value="manufacturing" style={{ background: "#0A1628" }}>Manufacturing</option>
            <option value="engineering" style={{ background: "#0A1628" }}>Engineering</option>
            <option value="fabrication" style={{ background: "#0A1628" }}>Fabrication</option>
            <option value="other" style={{ background: "#0A1628" }}>Other</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Tell us about your drawing workflow (optional)</label>
          <textarea
            rows={3}
            placeholder="How does your team currently manage drawing sets?"
            style={{ ...inputStyle, resize: "none" as const }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <button
          type="submit"
          className="btn-primary w-full py-3"
        >
          Request demo
        </button>
      </form>
    </div>
  );
}
