// /**
//  * ============================================
//  * COMPREHENSIVE TYPESCRIPT GUIDE
//  * Project Standards | APIs | Cookies | Validation
//  * ============================================
//  */

// // ============================================
// // 1. ASYNC/AWAIT & DELAY FUNCTIONS
// // ============================================

// /**
//  * Function that returns a value after specified delay
//  * MASALAN: delayHelloWorld("Hello World") returns "Hello World" after 3 seconds
//  */
// function delayHelloWorld(word: string): Promise<string> {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(word);
//     }, 3000);
//   });
// }

// // Usage
// delayHelloWorld("Hello World").then((data) => console.log(data));

// /**
//  * Generic delay function - works with any value
//  */
// function delayFunction<T>(value: T, delayMs: number = 3000): Promise<T> {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(value);
//     }, delayMs);
//   });
// }

// // Usage examples
// delayFunction("Hello", 2000).then((data) => console.log(data));
// delayFunction({ name: "John", age: 25 }, 1500).then((user) =>
//   console.log(user)
// );

// /**
//  * Async/await version
//  */
// async function delayWithAsync(word: string, delayMs: number = 3000): Promise<string> {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(word);
//     }, delayMs);
//   });
// }

// // Usage with async/await
// async function main() {
//   const result = await delayWithAsync("Hello World", 3000);
//   console.log(result);
// }

// // ============================================
// // 2. PROJECT STANDARDS
// // ============================================

// /**
//  * NAMING STANDARDS:
//  * - CAMEL case: function, method, variable
//  * - PASCAL case: class
//  * - KEBAB case: folder-file names
//  * - SNAKE case: css variables
//  */

// // ✅ CAMEL CASE - Functions, Methods, Variables
// function getUserData(userId: number): void {
//   // Correct
// }

// const userName: string = "John";
// let userAge: number = 25;

// // ✅ PASCAL CASE - Classes
// class UserModel {
//   public userId: number;
//   public userName: string;

//   constructor(id: number, name: string) {
//     this.userId = id;
//     this.userName = name;
//   }

//   public getUserInfo(): string {
//     return `${this.userName} (ID: ${this.userId})`;
//   }
// }

// // ✅ KEBAB CASE - Folder/File Names
// // Correct: user-controller.ts, user-service.ts, user-model.ts
// // Wrong: UserController.ts, userService.ts, usermodel.ts

// // ✅ SNAKE CASE - CSS Variables
// /*
// :root {
//   --primary-color: #3498db;
//   --secondary-color: #2ecc71;
//   --text-dark: #2c3e50;
// }
// */

// /**
//  * LOGGING STANDARDS
//  */

// // Logging levels
// enum LogLevel {
//   DEBUG = "DEBUG",
//   INFO = "INFO",
//   WARN = "WARN",
//   ERROR = "ERROR",
// }

// interface LogEntry {
//   timestamp: string;
//   level: LogLevel;
//   message: string;
//   data?: any;
// }

// class Logger {
//   private logs: LogEntry[] = [];

//   private formatLog(level: LogLevel, message: string, data?: any): LogEntry {
//     return {
//       timestamp: new Date().toISOString(),
//       level,
//       message,
//       data,
//     };
//   }

//   public debug(message: string, data?: any): void {
//     const log = this.formatLog(LogLevel.DEBUG, message, data);
//     this.logs.push(log);
//     console.log(`[${log.timestamp}] DEBUG: ${message}`, data || "");
//   }

//   public info(message: string, data?: any): void {
//     const log = this.formatLog(LogLevel.INFO, message, data);
//     this.logs.push(log);
//     console.log(`[${log.timestamp}] INFO: ${message}`, data || "");
//   }

//   public warn(message: string, data?: any): void {
//     const log = this.formatLog(LogLevel.WARN, message, data);
//     this.logs.push(log);
//     console.warn(`[${log.timestamp}] WARN: ${message}`, data || "");
//   }

//   public error(message: string, data?: any): void {
//     const log = this.formatLog(LogLevel.ERROR, message, data);
//     this.logs.push(log);
//     console.error(`[${log.timestamp}] ERROR: ${message}`, data || "");
//   }

//   public getLogs(): LogEntry[] {
//     return this.logs;
//   }
// }

// const logger = new Logger();

// // Usage
// logger.info("Application started");
// logger.debug("User logged in", { userId: 123 });
// logger.warn("Low memory", { available: "256MB" });
// logger.error("Database connection failed", { error: "ECONNREFUSED" });

// /**
//  * ERROR HANDLING STANDARDS
//  */

// // Custom error class
// class ApiError extends Error {
//   public statusCode: number;
//   public isOperational: boolean;

//   constructor(statusCode: number, message: string, isOperational: boolean = true) {
//     super(message);
//     this.statusCode = statusCode;
//     this.isOperational = isOperational;
//     Object.setPrototypeOf(this, new.target.prototype);
//   }
// }

// // Try-catch with proper error handling
// async function fetchUserWithErrorHandling(userId: number): Promise<any> {
//   try {
//     const response = await fetch(`/api/users/${userId}`);

//     if (!response.ok) {
//       throw new ApiError(
//         response.status,
//         `Failed to fetch user: ${response.statusText}`
//       );
//     }

//     const data = await response.json();
//     logger.info("User fetched successfully", { userId });
//     return data;
//   } catch (error) {
//     if (error instanceof ApiError) {
//       logger.error("API Error", {
//         statusCode: error.statusCode,
//         message: error.message,
//       });
//       throw error;
//     }

//     logger.error("Unknown error", { error: String(error) });
//     throw new ApiError(500, "Internal Server Error", false);
//   }
// }

// // Error handler middleware (Express)
// function errorHandler(
//   err: ApiError,
//   req: any,
//   res: any,
//   next: any
// ): void {
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Internal Server Error";

//   logger.error("Request failed", {
//     statusCode,
//     message,
//     path: req.path,
//   });

//   res.status(statusCode).json({
//     success: false,
//     statusCode,
//     message,
//     timestamp: new Date().toISOString(),
//   });
// }

// // ============================================
// // 3. API TYPES & REQUESTS
// // ============================================

// /**
//  * TYPE 1: TRADITIONAL API (XML, SOAP)
//  * Old approach, less commonly used now
//  */

// interface TraditionalApiResponse {
//   success: boolean;
//   message: string;
//   data: any;
// }

// // Simulated traditional API call
// function traditionalApiCall(url: string): Promise<TraditionalApiResponse> {
//   return fetch(url)
//     .then((response) => response.json())
//     .catch((error) => ({
//       success: false,
//       message: error.message,
//       data: null,
//     }));
// }

// /**
//  * TYPE 2: REST API (Modern Standard)
//  * Uses HTTP methods: GET, POST, PUT, DELETE, PATCH
//  * Resource-based URLs
//  */

// // REST API Request Interface
// interface RestApiRequest<T> {
//   method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
//   url: string;
//   headers?: Record<string, string>;
//   body?: T;
// }

// interface RestApiResponse<T> {
//   success: boolean;
//   statusCode: number;
//   data?: T;
//   error?: string;
// }

// class RestApiClient {
//   private baseUrl: string;
//   private defaultHeaders: Record<string, string>;

//   constructor(baseUrl: string) {
//     this.baseUrl = baseUrl;
//     this.defaultHeaders = {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
//     };
//   }

//   // GET request
//   async get<T>(endpoint: string): Promise<RestApiResponse<T>> {
//     try {
//       const response = await fetch(`${this.baseUrl}${endpoint}`, {
//         method: "GET",
//         headers: this.defaultHeaders,
//       });

//       const data = await response.json();
//       logger.info("GET request successful", { endpoint, statusCode: response.status });

//       return {
//         success: response.ok,
//         statusCode: response.status,
//         data: data,
//       };
//     } catch (error) {
//       logger.error("GET request failed", { endpoint, error });
//       return {
//         success: false,
//         statusCode: 500,
//         error: String(error),
//       };
//     }
//   }

//   // POST request
//   async post<T, R>(endpoint: string, body: T): Promise<RestApiResponse<R>> {
//     try {
//       const response = await fetch(`${this.baseUrl}${endpoint}`, {
//         method: "POST",
//         headers: this.defaultHeaders,
//         body: JSON.stringify(body),
//       });

//       const data = await response.json();
//       logger.info("POST request successful", { endpoint, statusCode: response.status });

//       return {
//         success: response.ok,
//         statusCode: response.status,
//         data: data,
//       };
//     } catch (error) {
//       logger.error("POST request failed", { endpoint, error });
//       return {
//         success: false,
//         statusCode: 500,
//         error: String(error),
//       };
//     }
//   }

//   // PUT request (full update)
//   async put<T, R>(endpoint: string, body: T): Promise<RestApiResponse<R>> {
//     try {
//       const response = await fetch(`${this.baseUrl}${endpoint}`, {
//         method: "PUT",
//         headers: this.defaultHeaders,
//         body: JSON.stringify(body),
//       });

//       const data = await response.json();
//       logger.info("PUT request successful", { endpoint, statusCode: response.status });

//       return {
//         success: response.ok,
//         statusCode: response.status,
//         data: data,
//       };
//     } catch (error) {
//       logger.error("PUT request failed", { endpoint, error });
//       return {
//         success: false,
//         statusCode: 500,
//         error: String(error),
//       };
//     }
//   }

//   // DELETE request
//   async delete<T>(endpoint: string): Promise<RestApiResponse<T>> {
//     try {
//       const response = await fetch(`${this.baseUrl}${endpoint}`, {
//         method: "DELETE",
//         headers: this.defaultHeaders,
//       });

//       const data = await response.json();
//       logger.info("DELETE request successful", { endpoint, statusCode: response.status });

//       return {
//         success: response.ok,
//         statusCode: response.status,
//         data: data,
//       };
//     } catch (error) {
//       logger.error("DELETE request failed", { endpoint, error });
//       return {
//         success: false,
//         statusCode: 500,
//         error: String(error),
//       };
//     }
//   }
// }

// // Usage
// const restApiClient = new RestApiClient("https://api.example.com");

// // GET users
// restApiClient.get<any>("/users").then((response) => {
//   if (response.success) {
//     console.log("Users:", response.data);
//   } else {
//     console.log("Error:", response.error);
//   }
// });

// // POST new user
// interface CreateUserRequest {
//   name: string;
//   email: string;
//   age: number;
// }

// interface CreateUserResponse {
//   id: number;
//   name: string;
//   email: string;
// }

// restApiClient
//   .post<CreateUserRequest, CreateUserResponse>("/users", {
//     name: "John Doe",
//     email: "john@example.com",
//     age: 25,
//   })
//   .then((response) => {
//     if (response.success) {
//       console.log("User created:", response.data);
//     }
//   });

// /**
//  * TYPE 3: GRAPHQL API
//  * Query-based, single endpoint, request exactly what you need
//  */

// interface GraphQLRequest {
//   query: string;
//   variables?: Record<string, any>;
// }

// interface GraphQLResponse<T> {
//   data?: T;
//   errors?: Array<{ message: string }>;
// }

// class GraphQLClient {
//   private endpoint: string;
//   private headers: Record<string, string>;

//   constructor(endpoint: string, token?: string) {
//     this.endpoint = endpoint;
//     this.headers = {
//       "Content-Type": "application/json",
//       Authorization: token ? `Bearer ${token}` : "",
//     };
//   }

//   async query<T>(query: string, variables?: Record<string, any>): Promise<GraphQLResponse<T>> {
//     try {
//       const response = await fetch(this.endpoint, {
//         method: "POST",
//         headers: this.headers,
//         body: JSON.stringify({
//           query,
//           variables: variables || {},
//         }),
//       });

//       const result: GraphQLResponse<T> = await response.json();
//       logger.info("GraphQL query executed", { query: query.slice(0, 50) });

//       return result;
//     } catch (error) {
//       logger.error("GraphQL request failed", { error });
//       return {
//         errors: [{ message: String(error) }],
//       };
//     }
//   }
// }

// // GraphQL Query Examples
// const getUsersQuery = `
//   query GetUsers($limit: Int) {
//     users(limit: $limit) {
//       id
//       name
//       email
//       posts {
//         title
//         content
//       }
//     }
//   }
// `;

// const createUserMutation = `
//   mutation CreateUser($name: String!, $email: String!) {
//     createUser(name: $name, email: $email) {
//       id
//       name
//       email
//     }
//   }
// `;

// // Usage
// const graphQLClient = new GraphQLClient("https://api.example.com/graphql");

// graphQLClient
//   .query(getUsersQuery, { limit: 10 })
//   .then((response) => {
//     if (response.data) {
//       console.log("Users:", response.data);
//     } else {
//       console.log("Errors:", response.errors);
//     }
//   });

// // ============================================
// // 4. COOKIES MANAGEMENT
// // ============================================

// /**
//  * Cookie Lifecycle:
//  * - Request: Client sends cookie to server (join/attach)
//  * - Response: Server sets/updates cookie
//  * - Self: Client destroys/removes cookie (logout)
//  */

// class CookieManager {
//   /**
//    * Set cookie
//    * @param name Cookie name
//    * @param value Cookie value
//    * @param days Days until expiration (0 = session cookie)
//    */
//   static setCookie(name: string, value: string, days: number = 7): void {
//     const date = new Date();
//     date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);

//     const expires = days === 0 ? "" : `; expires=${date.toUTCString()}`;
//     const secure = window.location.protocol === "https:" ? "; Secure" : "";
//     const sameSite = "; SameSite=Strict";

//     document.cookie = `${name}=${encodeURIComponent(value)}${expires}${secure}${sameSite}`;
//     logger.info("Cookie set", { name, days });
//   }

//   /**
//    * Get cookie value
//    */
//   static getCookie(name: string): string | null {
//     const nameEQ = name + "=";
//     const cookies = document.cookie.split(";");

//     for (let cookie of cookies) {
//       cookie = cookie.trim();
//       if (cookie.indexOf(nameEQ) === 0) {
//         return decodeURIComponent(cookie.substring(nameEQ.length));
//       }
//     }
//     return null;
//   }

//   /**
//    * Delete/Destroy cookie
//    * Set expiration to past date
//    */
//   static deleteCookie(name: string): void {
//     this.setCookie(name, "", -1);
//     logger.info("Cookie destroyed", { name });
//   }

//   /**
//    * Check if cookie exists
//    */
//   static hasCookie(name: string): boolean {
//     return this.getCookie(name) !== null;
//   }

//   /**
//    * Get all cookies
//    */
//   static getAllCookies(): Record<string, string> {
//     const cookies: Record<string, string> = {};
//     document.cookie.split(";").forEach((cookie) => {
//       const [name, value] = cookie.trim().split("=");
//       if (name) {
//         cookies[name] = decodeURIComponent(value || "");
//       }
//     });
//     return cookies;
//   }
// }

// // Usage - Join (Set cookie)
// CookieManager.setCookie("authToken", "abc123xyz789", 7); // 7 days
// CookieManager.setCookie("userId", "user123", 7);
// logger.info("Cookies joined/set");

// // Usage - Check
// if (CookieManager.hasCookie("authToken")) {
//   const token = CookieManager.getCookie("authToken");
//   logger.info("Auth token found", { token: token?.slice(0, 10) + "..." });
// }

// // Usage - Self Destroy
// function logout(): void {
//   CookieManager.deleteCookie("authToken");
//   CookieManager.deleteCookie("userId");
//   logger.info("User logged out - cookies destroyed");
// }

// // Server-side cookie management (Express)
// interface ServerCookieOptions {
//   maxAge?: number;
//   httpOnly?: boolean;
//   secure?: boolean;
//   sameSite?: "strict" | "lax" | "none";
// }

// function setServerCookie(res: any, name: string, value: string, options: ServerCookieOptions = {}): void {
//   const defaultOptions: ServerCookieOptions = {
//     maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
//     httpOnly: true, // Not accessible from JavaScript
//     secure: true, // HTTPS only
//     sameSite: "strict",
//     ...options,
//   };

//   res.cookie(name, value, defaultOptions);
//   logger.info("Server cookie set", { name });
// }

// function clearServerCookie(res: any, name: string): void {
//   res.clearCookie(name);
//   logger.info("Server cookie cleared", { name });
// }

// // ============================================
// // 5. VALIDATION
// // ============================================

// /**
//  * FRONTEND VALIDATION
//  * Validate user input before sending to server
//  * Better UX, instant feedback
//  */

// interface ValidationResult {
//   isValid: boolean;
//   errors: Record<string, string>;
// }

// class FrontendValidator {
//   /**
//    * Validate email format
//    */
//   static validateEmail(email: string): boolean {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   }

//   /**
//    * Validate password strength
//    */
//   static validatePassword(password: string): ValidationResult {
//     const errors: Record<string, string> = {};

//     if (password.length < 8) {
//       errors.length = "Password must be at least 8 characters";
//     }
//     if (!/[A-Z]/.test(password)) {
//       errors.uppercase = "Password must contain uppercase letter";
//     }
//     if (!/[0-9]/.test(password)) {
//       errors.number = "Password must contain number";
//     }
//     if (!/[!@#$%^&*]/.test(password)) {
//       errors.special = "Password must contain special character";
//     }

//     return {
//       isValid: Object.keys(errors).length === 0,
//       errors,
//     };
//   }

//   /**
//    * Validate required field
//    */
//   static validateRequired(value: string | null | undefined): boolean {
//     return value !== null && value !== undefined && value.trim() !== "";
//   }

//   /**
//    * Validate phone number
//    */
//   static validatePhoneNumber(phone: string): boolean {
//     const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
//     return phoneRegex.test(phone);
//   }

//   /**
//    * Validate form
//    */
//   static validateForm(formData: Record<string, any>, rules: Record<string, (value: any) => string | null>): ValidationResult {
//     const errors: Record<string, string> = {};

//     for (const [field, rule] of Object.entries(rules)) {
//       const error = rule(formData[field]);
//       if (error) {
//         errors[field] = error;
//       }
//     }

//     return {
//       isValid: Object.keys(errors).length === 0,
//       errors,
//     };
//   }
// }

// // Frontend validation usage
// const emailValid = FrontendValidator.validateEmail("user@example.com");
// const passwordValidation = FrontendValidator.validatePassword("Secure@123");

// const formValidation = FrontendValidator.validateForm(
//   {
//     email: "user@example.com",
//     password: "Secure@123",
//     phone: "+1-234-567-8900",
//   },
//   {
//     email: (email) =>
//       !FrontendValidator.validateEmail(email) ? "Invalid email format" : null,
//     password: (password) =>
//       !FrontendValidator.validatePassword(password).isValid
//         ? "Password too weak"
//         : null,
//     phone: (phone) =>
//       !FrontendValidator.validatePhoneNumber(phone)
//         ? "Invalid phone number"
//         : null,
//   }
// );

// logger.info("Frontend validation result", {
//   emailValid,
//   passwordValid: passwordValidation.isValid,
//   formValid: formValidation.isValid,
//   formErrors: formValidation.errors,
// });

// /**
//  * BACKEND VALIDATION
//  * Server-side validation for security
//  * Validates all incoming data
//  */

// interface BackendValidationRule {
//   field: string;
//   validators: Array<(value: any) => string | null>;
// }

// class BackendValidator {
//   /**
//    * Validate email in database
//    */
//   static async validateEmailUnique(email: string): Promise<boolean> {
//     // Simulated database check
//     const existingEmails = ["existing@example.com"];
//     return !existingEmails.includes(email);
//   }

//   /**
//    * Validate input length
//    */
//   static validateLength(value: string, min: number, max: number): string | null {
//     if (value.length < min) return `Minimum length is ${min}`;
//     if (value.length > max) return `Maximum length is ${max}`;
//     return null;
//   }

//   /**
//    * Validate number range
//    */
//   static validateRange(value: number, min: number, max: number): string | null {
//     if (value < min) return `Minimum value is ${min}`;
//     if (value > max) return `Maximum value is ${max}`;
//     return null;
//   }

//   /**
//    * Validate required field
//    */
//   static validateRequired(value: any): string | null {
//     if (!value || (typeof value === "string" && value.trim() === "")) {
//       return "This field is required";
//     }
//     return null;
//   }

//   /**
//    * Validate user input on backend (Express middleware)
//    */
//   static validateUserInput(req: any, res: any, next: any): void {
//     const { name, email, age } = req.body;

//     const errors: Record<string, string> = {};

//     // Validate name
//     const nameError = this.validateRequired(name) || this.validateLength(name, 2, 50);
//     if (nameError) errors.name = nameError;

//     // Validate email
//     const emailError = this.validateRequired(email) || !this.validateEmailFormat(email)
//       ? "Invalid email format"
//       : null;
//     if (emailError) errors.email = emailError;

//     // Validate age
//     const ageError = this.validateRange(age, 18, 120);
//     if (ageError) errors.age = ageError;

//     if (Object.keys(errors).length > 0) {
//       logger.warn("Backend validation failed", { errors });
//       return res.status(400).json({
//         success: false,
//         errors,
//       });
//     }

//     logger.info("Backend validation passed");
//     next();
//   }

//   static validateEmailFormat(email: string): boolean {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   }
// }

// /**
//  * DATABASE VALIDATION
//  * Schema validation, constraints, triggers
//  */

// // MongoDB Schema with Validation
// interface UserSchema {
//   _id?: string;
//   name: string;
//   email: string;
//   age: number;
//   isActive: boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

// class DatabaseValidator {
//   /**
//    * Validate schema before insert/update
//    */
//   static validateUserSchema(data: any): ValidationResult {
//     const errors: Record<string, string> = {};

//     if (!data.name || typeof data.name !== "string") {
//       errors.name = "Name is required and must be string";
//     }
//     if (!data.email || !this.validateEmail(data.email)) {
//       errors.email = "Valid email is required";
//     }
//     if (typeof data.age !== "number" || data.age < 0 || data.age > 150) {
//       errors.age = "Age must be number between 0 and 150";
//     }
//     if (typeof data.isActive !== "boolean") {
//       errors.isActive = "isActive must be boolean";
//     }

//     return {
//       isValid: Object.keys(errors).length === 0,
//       errors,
//     };
//   }

//   static validateEmail(email: string): boolean {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   }

//   /**
//    * Mongoose schema with validation
//    */
//   static getMongooseSchema() {
//     return `
//     // Mongoose example
//     const userSchema = new mongoose.Schema({
//       name: {
//         type: String,
//         required: [true, 'Name is required'],
//         minlength: [2, 'Name too short'],
//         maxlength: [50, 'Name too long']
//       },
//       email: {
//         type: String,
//         required: true,
//         unique: true,
//         match: [/^\\S+@\\S+\\.\\S+$/, 'Invalid email']
//       },
//       age: {
//         type: Number,
//         min: [0, 'Age cannot be negative'],
//         max: [150, 'Age too high']
//       },
//       isActive: {
//         type: Boolean,
//         default: true
//       },
//       createdAt: {
//         type: Date,
//         default: Date.now
//       }
//     });
//     `;
//   }
// }

// logger.info("Database schema validation configured");

// // ============================================
// // 6. COMPLETE FLOW EXAMPLE
// // ============================================

// /**
//  * Complete user registration flow with all validations
//  */

// interface UserRegistrationData {
//   name: string;
//   email: string;
//   password: string;
//   age: number;
// }

// async function userRegistrationFlow(userData: UserRegistrationData): Promise<void> {
//   logger.info("User registration started", { email: userData.email });

//   // Step 1: Frontend Validation
//   logger.debug("Step 1: Frontend Validation");
//   const frontendValidation = FrontendValidator.validateForm(userData, {
//     name: (name) =>
//       !name || name.trim() === "" ? "Name is required" : null,
//     email: (email) =>
//       !FrontendValidator.validateEmail(email) ? "Invalid email" : null,
//     password: (password) =>
//       !FrontendValidator.validatePassword(password).isValid
//         ? "Password too weak"
//         : null,
//     age: (age) =>
//       age < 18 ? "Must be 18 or older" : null,
//   });

//   if (!frontendValidation.isValid) {
//     logger.warn("Frontend validation failed", frontendValidation.errors);
//     throw new Error("Frontend validation failed");
//   }

//   // Step 2: Send to Backend (with cookie)
//   logger.debug("Step 2: Sending data to backend");
//   const response = await restApiClient.post<UserRegistrationData, CreateUserResponse>(
//     "/auth/register",
//     userData
//   );

//   if (!response.success) {
//     logger.error("Backend registration failed", response.error);
//     throw new Error(response.error);
//   }

//   // Step 3: Store auth cookie
//   logger.debug("Step 3: Setting auth cookie");
//   CookieManager.setCookie("authToken", "token_from_server", 7);
//   CookieManager.setCookie("userId", response.data?.id.toString() || "", 7);

//   logger.info("User registration completed successfully", { userId: response.data?.id });
// }

// // ============================================
// // 7. SUMMARY & BEST PRACTICES
// // ============================================

// const summaryNotes = `
// ╔════════════════════════════════════════════════════════════════════════╗
// ║          TYPESCRIPT PROJECT STANDARDS & BEST PRACTICES SUMMARY         ║
// ╚════════════════════════════════════════════════════════════════════════╝

// // 1️⃣ NAMING CONVENTIONS:
// //    ✅ camelCase: functions, methods, variables
// //    ✅ PascalCase: classes, interfaces, types
// //    ✅ kebab-case: folder and file names
// //    ✅ SNAKE_CASE: constants, CSS variables

// // 2️⃣ LOGGING:
// //    ✅ Use consistent logging format with timestamp
// //    ✅ Log levels: DEBUG, INFO, WARN, ERROR
// //    ✅ Include relevant context in logs
// //    ✅ Never log sensitive data (passwords, tokens)

// // 3️⃣ ERROR HANDLING:
// //    ✅ Use custom error classes
// //    ✅ Try-catch in async functions
// //    ✅ Return error responses with status codes
// //    ✅ Log all errors for debugging

// // 4️⃣ API TYPES:
// //    ✅ REST API: Standard for most applications
// //    ✅ GraphQL: When you need flexible queries
// //    ✅ Traditional API: Legacy systems

// // 5️⃣ COOKIES:
// //    ✅ Set: When user logs in (join/attach)
// //    ✅ Delete: When user logs out (self/destroy)
// //    ✅ Always use Secure, HttpOnly, SameSite flags
// //    ✅ Store sensitive data on server-side only

// // 6️⃣ VALIDATION - Three Layers:
// //    ✅ Frontend: User feedback, UX
// //    ✅ Backend: Security, data integrity
// //    ✅ Database: Schema constraints, triggers

// // 7️⃣ ASYNC PATTERNS:
// //    ✅ Use async/await over promises
// //    ✅ Always handle errors
// //    ✅ Use Promise.all() for parallel operations
// //    ✅ Use Promise.race() for timeout handling

// // 8️⃣ TYPE SAFETY:
// //    ✅ Use TypeScript interfaces for all data structures
// //    ✅ Define request/response types
// //    ✅ Use generics for reusable components
// //    ✅ Enable strict mode in tsconfig.json

// // 9️⃣ SECURITY:
// //    ✅ Validate all user inputs
// //    ✅ Sanitize data before database
// //    ✅ Use HTTPS only
// //    ✅ Implement rate limiting
// //    ✅ Use environment variables for secrets

// // 🔟 CODE ORGANIZATION:
// //    ✅ controllers/ - Handle requests
// //    ✅ services/ - Business logic
// //    ✅ models/ - Database models
// //    ✅ middleware/ - Express middleware
// //    ✅ utils/ - Helper functions
// //    ✅ types/ - TypeScript types/interfaces
// // `;

// // console.log(summaryNotes);
// // logger.info("Comprehensive guide completed");

// // // ============================================
// // // EXPORTS
// // // ============================================

// export {
//   Logger,
//   ApiError,
//   RestApiClient,
//   GraphQLClient,
//   CookieManager,
//   FrontendValidator,
//   BackendValidator,
//   DatabaseValidator,
//   delayHelloWorld,
//   delayFunction,
//   delayWithAsync,
//   UserModel,
// };