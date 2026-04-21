# Contributing to MeetMind

Thank you for your interest in contributing! 🎉

## How to Contribute

### Reporting Bugs
1. Check if bug already exists in [Issues](https://github.com/yourusername/meetmind/issues)
2. Create new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment (OS, Node version, etc.)

### Suggesting Features
1. Check [Discussions](https://github.com/yourusername/meetmind/discussions)
2. Create new discussion with:
   - Clear description
   - Use case
   - Why it's valuable
   - Possible implementation

### Pull Requests

#### Setup
```bash
# Fork and clone
git clone https://github.com/yourusername/meetmind.git
cd meetmind

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Create branch
git checkout -b feature/your-feature
```

#### Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation
- Test your changes
- Keep commits atomic and clear

#### Commit Messages
```
feat: add Zoom integration
fix: resolve caption capture bug
docs: update setup instructions
style: format code with prettier
refactor: simplify bot logic
test: add unit tests for API
```

#### Before Submitting
- [ ] Code runs without errors
- [ ] Tested locally
- [ ] Documentation updated
- [ ] No sensitive data in commits
- [ ] Follows project structure

#### Submit PR
1. Push to your fork
2. Create Pull Request
3. Fill out PR template
4. Wait for review

## Development

### Code Style
- TypeScript for type safety
- ESLint for linting
- Prettier for formatting
- Functional components (React)
- Async/await over promises

### Project Structure
```
backend/
  services/     # Business logic
  server.js     # Express app

frontend/
  components/   # Reusable UI
  pages/        # Route pages
  lib/          # Utilities
  types/        # TypeScript types
```

### Testing
```bash
# Run tests (when available)
npm test

# Lint
npm run lint

# Format
npm run format
```

## Questions?

- Open a [Discussion](https://github.com/yourusername/meetmind/discussions)
- Check [Documentation](./README.md)
- Review existing [Issues](https://github.com/yourusername/meetmind/issues)

## Code of Conduct

- Be respectful
- Be constructive
- Be collaborative
- Be patient

Thank you for contributing! 🚀
