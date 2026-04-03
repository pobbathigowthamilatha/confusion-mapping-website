"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/Card";
import { Textarea } from "@/components/Input";
import { Button } from "@/components/Button";
import { supabase } from "@/lib/supabaseClient";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("General");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleMicClick = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery((prev) => prev + (prev && !prev.endsWith(" ") ? " " : "") + transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'not-allowed') {
        alert("Microphone access denied. Please allow microphone permissions.");
      } else {
        alert("An error occurred with speech recognition: " + event.error);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // ✅ Check login
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      } else {
        setUser(data.user);
      }
    };

    getUser();
  }, [router]);

  // ✅ Analyze
  const handleAnalyze = async () => {
    if (!query.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      const newResult = data.result || "";
      setResult(newResult);

      if (newResult && query.trim()) {
        try {
          const history = JSON.parse(localStorage.getItem("confusionHistory") || "[]");
          history.unshift({
            id: Date.now().toString(),
            query: query.trim(),
            category: category,
            result: newResult,
            date: new Date().toISOString()
          });
          localStorage.setItem("confusionHistory", JSON.stringify(history));
        } catch (e) {
          console.error("Local storage save error", e);
        }
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // ✅ Export PDF
  const handleExportPDF = async () => {
    // Dynamically import pre-bundled jsPDF to avoid Turbopack fflate dynamic require errors
    const module = await import("jspdf/dist/jspdf.umd.min.js" as any);
    const jsPDF = module.jsPDF;
    const doc = new jsPDF();
    
    // Add Date
    const currentDate = new Date().toLocaleString();
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`Generated on: ${currentDate}`, 14, 15);
    
    // Title
    doc.setFontSize(22);
    doc.setTextColor(20, 20, 20);
    doc.text("Analysis Report", 14, 30);
    
    let yPos = 45;
    
    // Query Section
    doc.setFontSize(14);
    doc.setTextColor(0, 102, 204); 
    doc.text("Your Confusion / Input:", 14, yPos);
    yPos += 8;
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const splitQuery = doc.splitTextToSize(query || "No input provided.", 180);
    doc.text(splitQuery, 14, yPos);
    yPos += (splitQuery.length * 6) + 12;
    
    // Result Section
    doc.setFontSize(14);
    doc.setTextColor(0, 102, 204);
    doc.text("Detailed Analysis:", 14, yPos);
    yPos += 8;
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const splitResult = doc.splitTextToSize(result, 180);
    
    // Pagination check
    for (let i = 0; i < splitResult.length; i++) {
        if (yPos > 280) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(splitResult[i], 14, yPos);
        yPos += 6;
    }
    
    doc.save("analysis_report.pdf");
  };

  // ✅ Extract sections safely
  const getSection = (text: string, start: string, end: string) => {
    const startIndex = text.indexOf(start);
    if (startIndex === -1) return "";

    const endIndex = end ? text.indexOf(end, startIndex) : text.length;

    return text.substring(
      startIndex + start.length,
      endIndex !== -1 ? endIndex : text.length
    );
  };

  const parseList = (section: string) => {
    return section
      .split("-")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  };

  const focusMore = parseList(
    getSection(result, "Focus More:", "Focus Less:")
  );

  const focusLess = parseList(
    getSection(result, "Focus Less:", "Balance Tips:")
  );

  const balanceTips = parseList(
    getSection(result, "Balance Tips:", "Action Steps:")
  );

  const actionSteps = parseList(
    getSection(result, "Action Steps:", "")
  );

  return (
    <PageLayout>
      <div className={styles.dashboardLayout}>

        {/* Profile */}
        <Card className={styles.profileSummary}>
          <div className={styles.profileInfo}>
            <div className={styles.avatar}>
              {user?.email?.[0]?.toUpperCase() || "U"}
            </div>

            <div>
              <h2 className={styles.userName}>{user?.email}</h2>
              <p className={styles.userMeta}>Logged in user</p>
            </div>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </Card>

        {/* Input */}
        <Card className={styles.inputSection}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className={styles.sectionTitle} style={{ margin: 0 }}>What's on your mind?</h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                border: '1px solid var(--border, #ccc)',
                background: 'var(--background, #fff)',
                color: 'var(--foreground, #333)',
                fontWeight: '500'
              }}
            >
              <option value="General">🏷️ General</option>
              <option value="Math">📐 Math</option>
              <option value="Coding">💻 Coding</option>
              <option value="Life Advice">🌱 Life Advice</option>
              <option value="Relationships">❤️ Relationships</option>
            </select>
          </div>

          <div className={styles.textareaWrapper}>
            <Textarea
              placeholder="Type your confusion..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.textarea}
            />
            <button
              onClick={handleMicClick}
              className={`${styles.micButton} ${isListening ? styles.recording : ""}`}
              title={isListening ? "Listening..." : "Start voice input"}
            >
              🎤
            </button>
          </div>

          <div className={styles.actionRow}>
            <Button
              onClick={handleAnalyze}
              disabled={loading || !query.trim()}
              className={styles.analyzeBtn}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </Button>
          </div>
        </Card>

        {/* Output */}
        {result ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
              <Button onClick={handleExportPDF} variant="outline" style={{ background: "white", color: "#333", border: "1px solid #ccc", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                📄 Export as PDF
              </Button>
            </div>

            <div className={styles.resultsGrid}>

            <Card>
              <h4>🎯 Focus More</h4>
              <ul className={styles.list}>
                {focusMore.length > 0 ? (
                  focusMore.map((item, i) => (
                    <li key={i}>✨ {item}</li>
                  ))
                ) : (
                  <li>No data</li>
                )}
              </ul>
            </Card>

            <Card>
              <h4>🛑 Focus Less</h4>
              <ul className={styles.list}>
                {focusLess.length > 0 ? (
                  focusLess.map((item, i) => (
                    <li key={i}>⚠️ {item}</li>
                  ))
                ) : (
                  <li>No data</li>
                )}
              </ul>
            </Card>

            <Card>
              <h4>⚖️ Balance Tips</h4>
              <ul className={styles.list}>
                {balanceTips.length > 0 ? (
                  balanceTips.map((item, i) => (
                    <li key={i}>💡 {item}</li>
                  ))
                ) : (
                  <li>No data</li>
                )}
              </ul>
            </Card>

            <Card>
              <h4>🚀 Action Steps</h4>
              <ul className={styles.list}>
                {actionSteps.length > 0 ? (
                  actionSteps.map((item, i) => (
                    <li key={i}>🔥 {item}</li>
                  ))
                ) : (
                  <li>No action steps generated</li>
                )}
              </ul>
            </Card>

            </div>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>✨</div>
            <h3>No analysis yet</h3>
            <p>Type your confusion and click analyze.</p>
          </div>
        )}

      </div>
    </PageLayout>
  );
}