import market from '../content/market.json'

// Market strip — snapshot only, never live, never invented (PRD v1.2 §6).
// market.json ships with null values, so no index / gainer / loser is
// rendered until a verified snapshot (value + asOf + source) is added.
export default function MarketStrip() {
  const items = (market.indices || []).filter((i) => i.value != null && i.changePct != null)
  const gainers = (market.gainers || []).filter((g) => g.changePct != null)
  const losers = (market.losers || []).filter((g) => g.changePct != null)
  const hasData = items.length > 0 || gainers.length > 0 || losers.length > 0

  return (
    <section className="market-strip" id="market" aria-label="Market updates">
      <div className="container">
        {!hasData ? (
          <p className="market-empty">
            <strong>Market updates — snapshot coming soon.</strong> NIFTY, SENSEX and BANK NIFTY figures will
            appear here only as a verified snapshot, with the date, time and source shown. No live prices and no
            estimated figures are shown.
          </p>
        ) : (
          <>
            <div className="market-grid">
              {items.map((i) => (
                <div className="market-item" key={i.id}>
                  <span className="market-name">{i.name}</span>
                  <strong>{i.value}</strong>
                  <span className={i.changePct >= 0 ? 'up' : 'down'}>
                    {i.changePct >= 0 ? '▲' : '▼'} {Math.abs(i.changePct).toFixed(2)}%
                  </span>
                </div>
              ))}
              {gainers.length > 0 && (
                <div className="market-item">
                  <span className="market-name">Top Gainers</span>
                  {gainers.map((g) => (
                    <span key={g.symbol} className="up">
                      {g.symbol} +{g.changePct.toFixed(2)}%
                    </span>
                  ))}
                </div>
              )}
              {losers.length > 0 && (
                <div className="market-item">
                  <span className="market-name">Top Losers</span>
                  {losers.map((g) => (
                    <span key={g.symbol} className="down">
                      {g.symbol} −{Math.abs(g.changePct).toFixed(2)}%
                    </span>
                  ))}
                </div>
              )}
            </div>
            {market.asOf && market.source && (
              <p className="market-asof">
                Snapshot as of {new Date(market.asOf).toLocaleString('en-IN')} · Source: {market.source}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}
