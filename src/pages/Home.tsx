import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div className={styles.Hero}>
			<p className={styles.Kicker}>High-frequency Stellar arbitrage</p>
			<h1>ArbSight Core monitors order books and assembles atomic routes fast.</h1>
			<p>
				This starter repo is being shaped for backend-heavy arbitrage work:
				order book graph search, latency-sensitive path selection, and atomic
				transaction execution that fits inside a single ledger sequence.
			</p>
			<div className={styles.HeroActions}>
				<Link to="/debug">
					<Button variant="primary" size="md">
						<Icon.Code02 size="md" />
						Open Contract Explorer
					</Button>
				</Link>
				<Link to={labPrefix()}>
					<Button variant="tertiary" size="md">
						<Icon.SearchMd size="md" />
						Open Transaction Explorer
					</Button>
				</Link>
			</div>
		</div>

		<Card>
			<h2>
				<Icon.Shield02 size="lg" />
				Project focus
			</h2>
			<p>
				ArbSight Core is intended to evolve into a contribution-ready framework
				for arbitrage strategy development on Stellar. The emphasis is on
				strong internal structure, predictable execution, and tests that cover
				the edge cases most likely to break atomic trade flows.
			</p>
			<ul>
				<li>Order book graph construction and route discovery.</li>
				<li>Latency-aware scoring, pruning, and path ranking.</li>
				<li>Atomic execution helpers with tight ledger-sequence constraints.</li>
			</ul>
		</Card>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Scaffold sandbox
			</h2>
			<p>
				The sample contract sandbox remains available so the scaffold stays
				functional while the arbitrage framework grows.
			</p>
			<GuessTheNumber />
			<p>
				Use the built-in explorer and sample contract flow to verify the local
				workspace, then replace the scaffold pieces with backend strategy
				modules and execution tooling.
			</p>
		</Card>

		<Card>
			<h2>
				<Icon.BookOpen01 size="lg" />
				Contribution path
			</h2>
			<ol>
				<li>Build one market or execution module at a time.</li>
				<li>Cover routing logic and atomic flows with deterministic tests.</li>
				<li>Document assumptions around timing, slippage, and ledger windows.</li>
				<li>Use the Wave strategy in `WAVE.md` to keep issues tightly scoped.</li>
			</ol>
			<p>
				High-signal backend work will matter most here, so keep issues narrow and
				make the intended market behavior explicit from the start.
			</p>
		</Card>
	</div>
)

export default Home
