import { PendulumFooter } from "../components/PendulumFooter";

export function Expertise() {
  return (
    <div className="page-container page-expertise">
      <section className="expertise-section">
        <div className="section-header">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">What I build</h2>
        </div>
        <p className="expertise-description">
          Three areas I work in end to end — from the first dataset to a system someone can use.
        </p>

        <div className="expertise-grid">
          <div className="expertise-card">
            <span className="expertise-number">01</span>
            <div className="expertise-title">AI & LLM applications</div>
            <div className="expertise-text">
              LLM-powered applications, AI assistants, structured generation, and practical intelligent
              workflows.
            </div>
          </div>
          <div className="expertise-card">
            <span className="expertise-number">02</span>
            <div className="expertise-title">RAG & knowledge systems</div>
            <div className="expertise-text">
              Document-based AI applications using embeddings, vector search, semantic retrieval, and
              grounded responses.
            </div>
          </div>
          <div className="expertise-card">
            <span className="expertise-number">03</span>
            <div className="expertise-title">MCP & AI agents</div>
            <div className="expertise-text">
              Tool-using AI systems built with MCP, structured tool calling, and agent-based workflows.
            </div>
          </div>
        </div>

        <div className="ml-data-section">
          <h3 className="ml-data-title">ML & data</h3>
          <p className="ml-data-subtitle">From raw data to models people can use</p>
          <div className="ml-data-grid">
            <div className="ml-data-card">
              <div className="ml-data-title">Machine learning</div>
              <div className="ml-data-text">
                I work with data preprocessing, feature engineering, classification, regression, neural
                networks, model training, and evaluation to build predictive solutions.
              </div>
            </div>
            <div className="ml-data-card">
              <div className="ml-data-title">Data analytics</div>
              <div className="ml-data-text">
                I use Python, SQL, Pandas, NumPy, exploratory analysis, and visualization to understand
                datasets, identify patterns, and turn data into useful insights.
              </div>
            </div>
          </div>
        </div>

        <div className="stack-section">
          <div className="section-header">
            <span className="section-label">Stack</span>
            <h2 className="section-title">Technology I work with</h2>
          </div>
          <div className="stack-grid">
            <div className="stack-card">
              <span className="stack-number">01</span>
              <div className="stack-title">LLM applications</div>
              <div className="stack-tags">LLMs · Prompt engineering · Generative AI · AI assistants</div>
            </div>
            <div className="stack-card">
              <span className="stack-number">02</span>
              <div className="stack-title">RAG systems</div>
              <div className="stack-tags">
                Embeddings · Vector search · Vector databases · Semantic retrieval
              </div>
            </div>
            <div className="stack-card">
              <span className="stack-number">03</span>
              <div className="stack-title">MCP & agentic AI</div>
              <div className="stack-tags">
                MCP · AI agents · Tool calling · Workflow automation
              </div>
            </div>
            <div className="stack-card">
              <span className="stack-number">04</span>
              <div className="stack-title">Machine learning</div>
              <div className="stack-tags">
                Python · Scikit-learn · Neural networks · Model evaluation
              </div>
            </div>
            <div className="stack-card">
              <span className="stack-number">05</span>
              <div className="stack-title">Data analytics</div>
              <div className="stack-tags">
                Python · SQL · Pandas · NumPy · Data visualization
              </div>
            </div>
          </div>
        </div>

        <div className="process-section">
          <div className="section-header">
            <span className="section-label">Process</span>
            <h2 className="section-title">How a system gets built</h2>
          </div>
          <div className="process-grid">
            <div className="process-step">
              <span className="process-number">01</span>
              <div className="process-title">Understand</div>
              <div className="process-text">
                Analyze the problem, data, documents, requirements, and expected outcome.
              </div>
            </div>
            <div className="process-step">
              <span className="process-number">02</span>
              <div className="process-title">Build</div>
              <div className="process-text">
                Develop the ML model, RAG pipeline, LLM application, MCP server, or AI-agent workflow.
              </div>
            </div>
            <div className="process-step">
              <span className="process-number">03</span>
              <div className="process-title">Evaluate</div>
              <div className="process-text">
                Measure model performance, retrieval quality, reliability, and output quality using
                appropriate evaluation methods.
              </div>
            </div>
            <div className="process-step">
              <span className="process-number">04</span>
              <div className="process-title">Improve</div>
              <div className="process-text">
                Refine prompts, retrieval, models, workflows, and user experience based on evaluation
                results.
              </div>
            </div>
            <div className="process-step">
              <span className="process-number">05</span>
              <div className="process-title">Deliver</div>
              <div className="process-text">
                Turn the solution into a usable application or interactive system.
              </div>
            </div>
          </div>
        </div>
      </section>

      <PendulumFooter />
    </div>
  );
}