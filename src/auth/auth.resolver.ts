import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from '../user/user.type';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => User)
  async signup(
    @Args('name') name: string,
    @Args('email') email: string,
    @Args('password') password: string
  ) {
    return this.authService.signup(name, email, password);
  }

  @Mutation(() => User)
  async login(@Args('email') email: string, @Args('password') password: string) {
    const token = await this.authService.login(email, password);
    return token.accessToken;
  }
}
