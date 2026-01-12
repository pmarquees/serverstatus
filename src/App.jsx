import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const { ipcRenderer, shell } = window.require('electron');

const styles = {
  container: {
    width: '320px',
    minHeight: '200px',
    maxHeight: '600px',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(40px) saturate(180%)',
    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
    borderRadius: '12px',
    border: '0.5px solid rgba(0, 0, 0, 0.1)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)',
    overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
  },
  header: {
    padding: '12px 16px',
    borderBottom: '0.5px solid rgba(0, 0, 0, 0.1)',
    background: 'rgba(255, 255, 255, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#1d1d1f',
    letterSpacing: '-0.01em',
  },
  subtitle: {
    fontSize: '11px',
    color: '#86868b',
    marginTop: '2px',
  },
  content: {
    padding: '8px',
    maxHeight: '500px',
    overflowY: 'auto',
    overflowX: 'hidden',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 24px',
    color: '#86868b',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '32px',
    marginBottom: '12px',
    opacity: 0.5,
  },
  emptyText: {
    fontSize: '13px',
    lineHeight: '1.5',
    color: '#86868b',
  },
  serverCard: {
    background: '#ffffff',
    border: '0.5px solid rgba(0, 0, 0, 0.08)',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '6px',
    cursor: 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  serverCardHover: {
    background: '#f5f5f7',
    border: '0.5px solid rgba(0, 0, 0, 0.12)',
    transform: 'scale(1.01)',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  serverHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  portBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#34c759',
    boxShadow: '0 0 0 2px rgba(52, 199, 89, 0.2)',
  },
  port: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#1d1d1f',
    letterSpacing: '-0.02em',
  },
  command: {
    fontSize: '11px',
    color: '#86868b',
    marginBottom: '4px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontFamily: 'SF Mono, Monaco, monospace',
  },
  pid: {
    fontSize: '10px',
    color: '#aeaeb2',
    fontFamily: 'SF Mono, Monaco, monospace',
  },
  killButton: {
    background: '#ff3b30',
    border: 'none',
    color: '#ffffff',
    padding: '4px 12px',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  killButtonHover: {
    background: '#ff453a',
    transform: 'scale(1.05)',
  },
  refreshButton: {
    background: 'rgba(0, 0, 0, 0.05)',
    border: 'none',
    color: '#1d1d1f',
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease',
  },
  refreshButtonHover: {
    background: 'rgba(0, 0, 0, 0.1)',
  },
  clickHint: {
    fontSize: '10px',
    color: '#aeaeb2',
    marginTop: '4px',
    fontStyle: 'italic',
  },
};

const keyframes = `
  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.3);
  }
`;

function ServerCard({ server, onKill }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isKillHovered, setIsKillHovered] = useState(false);
  const [isKilling, setIsKilling] = useState(false);

  const handleKill = async (e) => {
    e.stopPropagation();
    setIsKilling(true);
    await onKill(server.pid);
  };

  const handleClick = () => {
    shell.openExternal(`http://localhost:${server.port}`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      style={{
        ...styles.serverCard,
        ...(isHovered && !isKilling ? styles.serverCardHover : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div style={styles.serverHeader}>
        <div style={styles.portBadge}>
          <div style={styles.statusDot} />
          <span style={styles.port}>localhost:{server.port}</span>
        </div>
        <button
          style={{
            ...styles.killButton,
            ...(isKillHovered ? styles.killButtonHover : {}),
            opacity: isKilling ? 0.5 : 1,
            pointerEvents: isKilling ? 'none' : 'auto',
          }}
          onMouseEnter={() => setIsKillHovered(true)}
          onMouseLeave={() => setIsKillHovered(false)}
          onClick={handleKill}
        >
          {isKilling ? 'Killing...' : 'Kill'}
        </button>
      </div>
      <div style={styles.command}>{server.command}</div>
      <div style={styles.pid}>PID: {server.pid}</div>
      {isHovered && <div style={styles.clickHint}>Click to open in browser</div>}
    </motion.div>
  );
}

function App() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshHovered, setIsRefreshHovered] = useState(false);

  const loadServers = async () => {
    setLoading(true);
    const result = await ipcRenderer.invoke('get-servers');
    setServers(result);
    setLoading(false);
  };

  useEffect(() => {
    loadServers();
    // Only scan on open, not continuously
  }, []);

  const handleKillServer = async (pid) => {
    await ipcRenderer.invoke('kill-server', pid);
    setTimeout(loadServers, 500);
  };

  return (
    <>
      <style>{keyframes}</style>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={styles.container}
      >
        <div style={styles.header}>
          <div>
            <div style={styles.title}>Local Servers</div>
            <div style={styles.subtitle}>
              {servers.length} {servers.length === 1 ? 'server' : 'servers'} running
            </div>
          </div>

          <button
            style={{
              ...styles.refreshButton,
              ...(isRefreshHovered ? styles.refreshButtonHover : {}),
            }}
            onMouseEnter={() => setIsRefreshHovered(true)}
            onMouseLeave={() => setIsRefreshHovered(false)}
            onClick={loadServers}
          >
            ↻
          </button>
        </div>

        <div style={styles.content}>
          <AnimatePresence mode="popLayout">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={styles.emptyState}
              >
                <div style={styles.emptyText}>Scanning ports...</div>
              </motion.div>
            ) : servers.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={styles.emptyState}
              >
                <div style={styles.emptyIcon}>🔌</div>
                <div style={styles.emptyText}>
                  No servers running
                  <br />
                  <span style={{ fontSize: '11px', opacity: 0.7 }}>
                    Start a dev server to see it here
                  </span>
                </div>
              </motion.div>
            ) : (
              servers.map((server) => (
                <ServerCard
                  key={server.pid}
                  server={server}
                  onKill={handleKillServer}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

export default App;
