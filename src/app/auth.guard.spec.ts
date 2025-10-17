import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard'; // Ensure this path is correct

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [AuthGuard]
    });

    guard = TestBed.inject(AuthGuard);
    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow navigation if the user is authenticated', () => {
    // Mock the token existence
    spyOn(localStorage, 'getItem').and.returnValue('some-token');
    
    const result = guard.canActivate();
    expect(result).toBeTrue();
  });

  it('should deny navigation if the user is not authenticated', () => {
    // Mock the absence of a token
    spyOn(localStorage, 'getItem').and.returnValue(null);
    spyOn(router, 'navigate');

    const result = guard.canActivate();
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
