const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Booking System API',
      version: '1.0.0',
      description:
        'REST API for a Booking System with JWT authentication, role-based access control (user, professional, admin), and full CRUD operations for appointments, services, feedback, and profiles.',
      contact: {
        name: 'Booking System Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:8000',
        description: 'Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token (obtained from /api/sign/login)',
        },
      },
      schemas: {
        // ─── Auth ───────────────────────────────────────────────
        SignupRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Ahmed Hassan' },
            email: { type: 'string', format: 'email', example: 'ahmed@example.com' },
            password: { type: 'string', format: 'password', example: 'StrongPass123!' },
            role: {
              type: 'string',
              enum: ['user', 'professional', 'admin'],
              default: 'user',
              example: 'user',
            },
            specialty: {
              type: 'string',
              example: 'Cardiology',
              description: 'Required only when role is "professional"',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'ahmed@example.com' },
            password: { type: 'string', format: 'password', example: 'StrongPass123!' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            message: { type: 'string', example: 'Logged in successfully' },
            user: {
              type: 'object',
              properties: {
                _id: { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0d' },
                name: { type: 'string', example: 'Ahmed Hassan' },
                email: { type: 'string', example: 'ahmed@example.com' },
                role: { type: 'string', example: 'user' },
              },
            },
          },
        },

        // ─── Appointment ────────────────────────────────────────
        AppointmentRequest: {
          type: 'object',
          required: ['professionalId', 'serviceId', 'date', 'timeSlot'],
          properties: {
            professionalId: { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0d' },
            serviceId: { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c1e' },
            date: { type: 'string', format: 'date', example: '2026-06-15' },
            timeSlot: { type: 'string', example: '10:00 AM' },
            notes: { type: 'string', example: 'Please bring previous reports' },
          },
        },
        AppointmentUpdateRequest: {
          type: 'object',
          properties: {
            date: { type: 'string', format: 'date', example: '2026-06-20' },
            timeSlot: { type: 'string', example: '11:00 AM' },
            status: {
              type: 'string',
              enum: ['booked', 'completed', 'cancelled'],
              example: 'completed',
            },
          },
        },
        Appointment: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            userId: { type: 'string' },
            professionalId: { type: 'string' },
            serviceId: { type: 'string' },
            date: { type: 'string', format: 'date-time' },
            timeSlot: { type: 'string' },
            status: { type: 'string', enum: ['booked', 'completed', 'cancelled'] },
            notes: { type: 'string' },
            totalPrice: { type: 'number' },
          },
        },

        // ─── Service ────────────────────────────────────────────
        ServiceRequest: {
          type: 'object',
          required: ['name', 'price'],
          properties: {
            name: { type: 'string', example: 'Dental Cleaning' },
            description: { type: 'string', example: 'Full dental cleaning and checkup' },
            price: { type: 'number', example: 250 },
            discount: { type: 'number', example: 10, description: 'Discount percentage (0-100)' },
            professionalId: {
              type: 'string',
              example: '664f1a2b3c4d5e6f7a8b9c0d',
              description: 'Required only when role is admin',
            },
          },
        },
        Service: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number' },
            discount: { type: 'number' },
            professionalId: { type: 'object', properties: { _id: { type: 'string' }, name: { type: 'string' } } },
          },
        },

        // ─── Feedback ───────────────────────────────────────────
        FeedbackRequest: {
          type: 'object',
          required: ['professionalId', 'rating'],
          properties: {
            professionalId: { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0d' },
            rating: { type: 'integer', minimum: 1, maximum: 5, example: 5 },
            comment: { type: 'string', example: 'Very professional and helpful!' },
          },
        },
        Feedback: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            userId: { type: 'object', properties: { _id: { type: 'string' }, name: { type: 'string' } } },
            professionalId: { type: 'object', properties: { _id: { type: 'string' }, name: { type: 'string' } } },
            rating: { type: 'integer' },
            comment: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },

        // ─── Profile ────────────────────────────────────────────
        ProfileUpdateRequest: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Ahmed Hassan' },
            email: { type: 'string', format: 'email', example: 'new@example.com' },
          },
        },
        ChangePasswordRequest: {
          type: 'object',
          required: ['currentPassword', 'newPassword'],
          properties: {
            currentPassword: { type: 'string', format: 'password', example: 'OldPass123!' },
            newPassword: { type: 'string', format: 'password', example: 'NewPass456!' },
          },
        },
        Profile: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            profilePicture: { type: 'string', nullable: true },
            verified: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },

        // ─── Shared ─────────────────────────────────────────────
        SuccessMessage: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Operation completed successfully' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'An error occurred' },
          },
        },
      },
    },
    tags: [
      { name: 'Auth', description: 'Registration, login, and logout' },
      { name: 'Appointments', description: 'Booking and managing appointments' },
      { name: 'Services', description: 'Service listings managed by professionals/admins' },
      { name: 'Feedback', description: 'Reviews and ratings for professionals' },
      { name: 'Profile', description: 'User profile management' },
      { name: 'Users', description: 'User lookup (professionals list)' },
    ],
    paths: {
      // ════════════════════════════════════════════════
      //  AUTH
      // ════════════════════════════════════════════════
      '/api/sign/signup': {
        post: {
          tags: ['Auth'],
          summary: 'Register a new account',
          description:
            'Creates a new user account. If role is "professional", also creates a Professional record with the given specialty.',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/SignupRequest' } },
            },
          },
          responses: {
            201: {
              description: 'Account created successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string' },
                      result: { $ref: '#/components/schemas/Profile' },
                    },
                  },
                },
              },
            },
            400: { description: 'Validation error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
            401: { description: 'User already exists', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
            500: { description: 'Internal server error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          },
        },
      },
      '/api/sign/login': {
        post: {
          tags: ['Auth'],
          summary: 'Login and receive JWT token',
          description:
            'Authenticates the user and returns a JWT token. The token is also stored in an HTTP-only cookie named "Authorization".',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } },
            },
          },
          responses: {
            200: {
              description: 'Logged in successfully',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } },
              },
            },
            400: { description: 'Validation error' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/api/sign/logout': {
        post: {
          tags: ['Auth'],
          summary: 'Logout and clear session cookie',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'Logged out successfully', content: { 'application/json': { schema: { $ref: '#/components/schemas/SuccessMessage' } } } },
          },
        },
      },

      // ════════════════════════════════════════════════
      //  APPOINTMENTS
      // ════════════════════════════════════════════════
      '/api/appointments': {
        get: {
          tags: ['Appointments'],
          summary: 'Get appointments (role-based)',
          description:
            '- **user**: sees their own appointments\n- **professional**: sees appointments assigned to them\n- **admin**: sees all appointments\n\nOptionally filter by `?status=booked|completed|cancelled`',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'status',
              in: 'query',
              description: 'Filter by appointment status',
              schema: { type: 'string', enum: ['booked', 'completed', 'cancelled'] },
            },
          ],
          responses: {
            200: {
              description: 'List of appointments',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      count: { type: 'integer' },
                      appointments: { type: 'array', items: { $ref: '#/components/schemas/Appointment' } },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized — missing or invalid token' },
          },
        },
        post: {
          tags: ['Appointments'],
          summary: 'Book a new appointment',
          description: '**Role required: user only.** Validates that the time slot is not already taken.',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/AppointmentRequest' } },
            },
          },
          responses: {
            201: { description: 'Appointment booked successfully' },
            400: { description: 'Validation error or time slot already booked' },
            401: { description: 'Unauthorized' },
            403: { description: 'Only users can book appointments' },
            404: { description: 'Professional or service not found' },
          },
        },
      },
      '/api/appointments/{id}': {
        put: {
          tags: ['Appointments'],
          summary: 'Update an appointment',
          description:
            '**Roles: user, professional, admin.** Users and professionals can only update their own appointments.',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Appointment ID' },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/AppointmentUpdateRequest' } },
            },
          },
          responses: {
            200: { description: 'Appointment updated successfully' },
            400: { description: 'Time slot conflict' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden — not your appointment' },
            404: { description: 'Appointment not found' },
          },
        },
        delete: {
          tags: ['Appointments'],
          summary: 'Cancel an appointment',
          description: 'Sets appointment status to "cancelled". **Roles: user, professional, admin.**',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Appointment ID' },
          ],
          responses: {
            200: { description: 'Appointment cancelled successfully' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
            404: { description: 'Appointment not found' },
          },
        },
      },

      // ════════════════════════════════════════════════
      //  SERVICES
      // ════════════════════════════════════════════════
      '/api/services': {
        get: {
          tags: ['Services'],
          summary: 'Get all services (with optional filters)',
          description:
            '- **professional**: sees only their own services\n- **user / admin**: sees all services\n\nSupports `?search=`, `?minPrice=`, `?maxPrice=`, `?sort=price_asc|price_desc`',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Search by name or description' },
            { name: 'minPrice', in: 'query', schema: { type: 'number' }, description: 'Minimum price filter' },
            { name: 'maxPrice', in: 'query', schema: { type: 'number' }, description: 'Maximum price filter' },
            { name: 'sort', in: 'query', schema: { type: 'string', enum: ['price_asc', 'price_desc'] }, description: 'Sort order' },
          ],
          responses: {
            200: {
              description: 'List of services',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      count: { type: 'integer' },
                      services: { type: 'array', items: { $ref: '#/components/schemas/Service' } },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
          },
        },
        post: {
          tags: ['Services'],
          summary: 'Create a new service',
          description: '**Roles: professional, admin.** Admin must supply `professionalId`. Professional uses their own ID automatically.',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/ServiceRequest' } },
            },
          },
          responses: {
            201: { description: 'Service created successfully' },
            400: { description: 'Validation error' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden — not a professional or admin' },
          },
        },
      },
      '/api/services/{id}': {
        put: {
          tags: ['Services'],
          summary: 'Update a service',
          description: '**Roles: professional (own services only), admin (any service).**',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Service ID' },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/ServiceRequest' } },
            },
          },
          responses: {
            200: { description: 'Service updated successfully' },
            403: { description: 'Forbidden' },
            404: { description: 'Service not found' },
          },
        },
        delete: {
          tags: ['Services'],
          summary: 'Delete a service',
          description: '**Roles: professional (own services only), admin (any service).**',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Service ID' },
          ],
          responses: {
            200: { description: 'Service deleted successfully' },
            403: { description: 'Forbidden' },
            404: { description: 'Service not found' },
          },
        },
      },

      // ════════════════════════════════════════════════
      //  FEEDBACK
      // ════════════════════════════════════════════════
      '/api/feedback': {
        get: {
          tags: ['Feedback'],
          summary: 'Get feedback (role-based)',
          description:
            '- **user**: sees feedback they submitted\n- **professional**: sees feedback left for them\n- **admin**: sees all feedback\n\nOptionally filter by `?professionalId=` to see all reviews for a specific professional.',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'professionalId', in: 'query', schema: { type: 'string' }, description: 'Filter feedback by professional ID' },
          ],
          responses: {
            200: {
              description: 'List of feedback',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      count: { type: 'integer' },
                      feedbacks: { type: 'array', items: { $ref: '#/components/schemas/Feedback' } },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
          },
        },
        post: {
          tags: ['Feedback'],
          summary: 'Submit feedback for a professional',
          description:
            '**Role required: user only.** The user must have a completed appointment with the professional before submitting feedback.',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/FeedbackRequest' } },
            },
          },
          responses: {
            201: { description: 'Feedback submitted successfully' },
            400: { description: 'Validation error' },
            403: { description: 'Only users with a completed appointment can leave feedback' },
            404: { description: 'Professional not found' },
          },
        },
      },

      // ════════════════════════════════════════════════
      //  PROFILE
      // ════════════════════════════════════════════════
      '/api/profile': {
        get: {
          tags: ['Profile'],
          summary: 'Get current user profile',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'User profile data',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      user: { $ref: '#/components/schemas/Profile' },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
          },
        },
        put: {
          tags: ['Profile'],
          summary: 'Update profile name and email',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/ProfileUpdateRequest' } },
            },
          },
          responses: {
            200: { description: 'Profile updated successfully' },
            400: { description: 'Validation error or email already in use' },
            401: { description: 'Unauthorized' },
          },
        },
      },
      '/api/profile/picture': {
        post: {
          tags: ['Profile'],
          summary: 'Upload profile picture',
          description: 'Accepts a `multipart/form-data` request with a `profilePicture` image file.',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'multipart/form-data': {
                schema: {
                  type: 'object',
                  properties: {
                    profilePicture: { type: 'string', format: 'binary' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Profile picture updated successfully' },
            400: { description: 'No file uploaded or invalid format' },
            401: { description: 'Unauthorized' },
          },
        },
        delete: {
          tags: ['Profile'],
          summary: 'Delete profile picture',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'Profile picture deleted successfully' },
            401: { description: 'Unauthorized' },
          },
        },
      },
      '/api/profile/password': {
        put: {
          tags: ['Profile'],
          summary: 'Change password',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/ChangePasswordRequest' } },
            },
          },
          responses: {
            200: { description: 'Password changed successfully' },
            400: { description: 'Incorrect current password or validation error' },
            401: { description: 'Unauthorized' },
          },
        },
      },

      // ════════════════════════════════════════════════
      //  USERS
      // ════════════════════════════════════════════════
      '/api/users/professionals': {
        get: {
          tags: ['Users'],
          summary: 'Get list of all professionals',
          description: 'Returns all users with role "professional". Useful for populating dropdowns in the frontend.',
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'List of professionals',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      professionals: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            _id: { type: 'string' },
                            name: { type: 'string' },
                            specialty: { type: 'string' },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
          },
        },
      },
    },
  },
  apis: [], // paths are defined inline above
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
