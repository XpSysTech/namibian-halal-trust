import { TestBed } from '@angular/core/testing';

import { CertifiedClientsService} from './certified-clients.service';

describe('CertifiedClientsServiceService', () => {
  let service: CertifiedClientsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CertifiedClientsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
