"use client";

import React, { useState, useEffect } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/Button";
import styles from "./history.module.css";
import { useRouter } from "next/navigation";

interface HistoryItem {
  id: string;
  query: string;
  category: string;
  result: string;
  date: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("confusionHistory") || "[]");
      setHistory(data);
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  const filteredHistory = filter === "All" 
    ? history 
    : history.filter(item => item.category === filter);

  const handleExportSinglePDF = async (item: HistoryItem) => {
    const module = await import("jspdf/dist/jspdf.umd.min.js" as any);
    const jsPDF = module.jsPDF;
    const doc = new jsPDF();
    
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 15);
    
    doc.setFontSize(22);
    doc.setTextColor(20, 20, 20);
    doc.text("Historical Analysis Report", 14, 30);
    
    let yPos = 45;
    
    doc.setFontSize(14);
    doc.setTextColor(0, 102, 204); 
    doc.text(`Category: ${item.category} | Date: ${new Date(item.date).toLocaleString()}`, 14, yPos);
    yPos += 12;

    doc.text("Your Confusion / Input:", 14, yPos);
    yPos += 8;
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const splitQuery = doc.splitTextToSize(item.query, 180);
    doc.text(splitQuery, 14, yPos);
    yPos += (splitQuery.length * 6) + 12;
    
    doc.setFontSize(14);
    doc.setTextColor(0, 102, 204);
    doc.text("Detailed Analysis:", 14, yPos);
    yPos += 8;
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const splitResult = doc.splitTextToSize(item.result, 180);
    
    for (let i = 0; i < splitResult.length; i++) {
        if (yPos > 280) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(splitResult[i], 14, yPos);
        yPos += 6;
    }
    
    doc.save(`analysis_${item.id}.pdf`);
  };

  const handleExportAllPDF = async () => {
      if (filteredHistory.length === 0) return;
      const module = await import("jspdf/dist/jspdf.umd.min.js" as any);
      const jsPDF = module.jsPDF;
      const doc = new jsPDF();

      doc.setFontSize(22);
      doc.setTextColor(0);
      doc.text(`History Archive (${filter})`, 14, 20);
      let yPos = 35;

      filteredHistory.forEach((item, index) => {
          if (yPos > 250) {
              doc.addPage();
              yPos = 20;
          }
          doc.setFontSize(14);
          doc.setTextColor(0, 102, 204);
          doc.text(`[${item.category}] - ${new Date(item.date).toLocaleDateString()}`, 14, yPos);
          yPos += 8;
          
          doc.setFontSize(10);
          doc.setTextColor(60);
          const splitQ = doc.splitTextToSize("Q: " + item.query, 180);
          doc.text(splitQ, 14, yPos);
          yPos += (splitQ.length * 5) + 6;
          
          if (yPos > 270) { doc.addPage(); yPos = 20; }

          const splitR = doc.splitTextToSize("A: " + item.result.substring(0, 300) + "...", 180);
          doc.text(splitR, 14, yPos);
          yPos += (splitR.length * 5) + 15;
      });

      doc.save(`confusion_history_archive.pdf`);
  };

  return (
    <PageLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Your Confusion History</h1>
          <div className={styles.controls}>
            <select 
              className={styles.filterSelect}
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="General">General</option>
              <option value="Math">Math</option>
              <option value="Coding">Coding</option>
              <option value="Life Advice">Life Advice</option>
              <option value="Relationships">Relationships</option>
            </select>
            <Button onClick={handleExportAllPDF} variant="outline" disabled={filteredHistory.length === 0}>
              📄 Export Filtered (PDF)
            </Button>
          </div>
        </div>

        {filteredHistory.length > 0 ? (
          <div className={styles.historyList}>
            {filteredHistory.map((item) => (
              <div key={item.id} className={styles.historyCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.categoryTag}>{item.category}</span>
                  <span className={styles.date}>{new Date(item.date).toLocaleString()}</span>
                </div>
                
                <div className={styles.querySection}>
                  <h4>Confusion</h4>
                  <p className={styles.queryText}>{item.query}</p>
                </div>
                
                <div className={styles.resultSection}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <h4>Analysis Snapshot</h4>
                      <button onClick={() => handleExportSinglePDF(item)} style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#0066cc', textDecoration: 'underline', fontSize: '0.9rem' }}>
                          Export this result (PDF)
                      </button>
                  </div>
                  <div className={styles.resultText}>
                    {item.result.substring(0, 300)}
                    {item.result.length > 300 ? "..." : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h2>No history found.</h2>
            <p>Start analyzing your confusions on the dashboard to see them saved here!</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
