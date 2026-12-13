'use client';

import { Button } from '@atoms/Button';
import { Dialog } from '@molecules/Dialog';
import { IconButton } from '@molecules/IconButton';
import { useState } from 'react';

export const DialogShowcase = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex flex-col gap-space-m">
      <h2 className="type-label">Dialog</h2>
      <p>
        Centred modal. Closes on escape, backdrop click or the close button.
      </p>
      <div>
        <Dialog
          open={isOpen}
          onOpenChange={setIsOpen}
        >
          <Dialog.Trigger render={<Button>Open dialog</Button>} />
          <Dialog.Popup>
            <div className="flex items-center justify-between gap-space-s border-b-retro border-retro-ink p-space-s">
              <Dialog.Title>Dialog title</Dialog.Title>
              <Dialog.Close
                render={
                  <IconButton
                    icon="close"
                    variant="primary"
                    label="Close dialog"
                  />
                }
              />
            </div>
            <p className="p-space-s">Dialog content goes here.</p>
          </Dialog.Popup>
        </Dialog>
      </div>
    </section>
  );
};
