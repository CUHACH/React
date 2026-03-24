import { JSX } from "react";
import './loading-page.css';

export default function LoadingPage(): JSX.Element {
  return (
    <div className="loading-page">
      <div className="spinner" data-testid="spinner" />
    </div>
  );
}