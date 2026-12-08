import { Routes, Route, Navigate } from 'react-router';

import { MainLayout } from '../layouts/MainLayout/MainLayout';

import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Repertoire } from '../pages/Repertoire/Repertoire';
import { Trainer } from '../pages/Trainer/Trainer';
import { Tactics } from '../pages/Tactics/Tactics';
import { Analysis } from '../pages/Analysis/Analysis';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/repertoire" element={<Repertoire />} />
        <Route path="/trainer" element={<Trainer />} />
        <Route path="/tactics" element={<Tactics />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
