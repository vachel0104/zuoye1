import React from 'react';

interface IPhoneFrameProps {
  children: React.ReactNode;
  statusBarBg?: string;
  showHomeIndicator?: boolean;
  hasCompletedOnboarding: boolean;
  onResetDemo?: () => void;
  currentRouteLabel?: string;
}

export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({ children }) => {
  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#111111]">
      <div id="app-shell">
        <div
          className="absolute inset-0 box-border h-full w-full overflow-hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="relative h-full w-full overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
};
