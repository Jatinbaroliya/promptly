import { useState } from 'react';
import { generateScenarios, approveScenario } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [requirement, setRequirement] = useState('');
  const [generatedScenarios, setGeneratedScenarios] = useState('');
  const [happyPathScenarios, setHappyPathScenarios] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [error, setError] = useState('');

  const extractHappyPathScenarios = (scenariosText) => {
    if (!scenariosText) return [];

    const lines = scenariosText.split('\n');
    const happyPaths = [];
    let currentScenario = '';
    let inScenario = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (line.startsWith('Scenario:') || line.startsWith('Scenario Outline:')) {
        if (currentScenario && inScenario) {
          happyPaths.push(currentScenario.trim());
        }
        currentScenario = line;
        inScenario = true;
      } else if (inScenario && (line.startsWith('Given') || line.startsWith('When') || line.startsWith('Then') || line.startsWith('And') || line.startsWith('But'))) {
        currentScenario += '\n' + line;
      } else if (inScenario && line === '') {
        if (currentScenario) {
          happyPaths.push(currentScenario.trim());
          currentScenario = '';
          inScenario = false;
        }
      } else if (inScenario) {
        currentScenario += '\n' + line;
      }
    }

    if (currentScenario && inScenario) {
      happyPaths.push(currentScenario.trim());
    }

    return happyPaths.filter(scenario => 
      scenario.toLowerCase().includes('happy') || 
      scenario.toLowerCase().includes('positive') ||
      scenario.toLowerCase().includes('success')
    );
  };

  const handleGenerate = async () => {
    if (!requirement.trim()) {
      setError('Please enter a requirement');
      return;
    }

    setIsGenerating(true);
    setError('');
    setGeneratedScenarios('');
    setHappyPathScenarios([]);

    try {
      const data = await generateScenarios(requirement);
      const scenariosText = data.scenarios || '';
      setGeneratedScenarios(scenariosText);
      
      const happyPaths = extractHappyPathScenarios(scenariosText);
      setHappyPathScenarios(happyPaths);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApprove = async () => {
    if (happyPathScenarios.length === 0) {
      setError('No happy path scenarios found to approve');
      return;
    }

    setIsApproving(true);
    setError('');

    try {
      const firstHappyPath = happyPathScenarios[0];
      await approveScenario(firstHappyPath);
      alert('Test Approved & Executed');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsApproving(false);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>LLM-Assisted BDD Functional Testing</h1>
      </header>

      <main className="dashboard-main">
        <section className="requirement-section">
          <label htmlFor="requirement" className="label">
            Business Requirement
          </label>
          <textarea
            id="requirement"
            className="requirement-input"
            placeholder="Enter your plain-English business requirement here..."
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            rows={8}
          />
          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating...' : 'Generate Scenarios'}
          </button>
        </section>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {generatedScenarios && (
          <section className="scenarios-section">
            <h2>Generated Gherkin Scenarios</h2>
            <textarea
              className="scenarios-output"
              value={generatedScenarios}
              readOnly
              rows={15}
            />
          </section>
        )}

        {happyPathScenarios.length > 0 && (
          <section className="happy-path-section">
            <h2>Happy Path Scenarios Found</h2>
            <div className="happy-path-list">
              {happyPathScenarios.map((scenario, index) => (
                <div key={index} className="happy-path-item">
                  <pre>{scenario}</pre>
                </div>
              ))}
            </div>
            <button
              className="btn btn-success"
              onClick={handleApprove}
              disabled={isApproving}
            >
              {isApproving ? 'Approving...' : 'Approve & Execute Happy Path'}
            </button>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
