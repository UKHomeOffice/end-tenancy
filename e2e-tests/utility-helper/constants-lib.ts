export class ConstantsLib {
  static readonly FULL_NAME = 'HOF TEST';
  static readonly B_FULL_NAME = 'HOF Tenant1';
  static readonly C_FULL_NAME = 'HOF Tenant2';
  static readonly D_FULL_NAME = 'HOF Tenant Left';
  static readonly LANDLORD_AGENT_NAME = 'HOF LandLord Agent';
  static readonly LANDLORD_NAME = 'HOF LandLord';
  static readonly COMPANY_NAME = 'Test UK Ltd';
  static readonly ADDRESS_LINE_1 = '100';
  static readonly ADDRESS_LINE_2 = 'Tenth St';
  static readonly TOWN_OR_CITY = 'HULL';
  static readonly POSTCODE = 'M11 1HH';
  static readonly B_ADDRESS_LINE_1 = '89';
  static readonly B_ADDRESS_LINE_2 = 'HOF St';
  static readonly B_TOWN_OR_CITY = 'Leeds';
  static readonly B_POSTCODE = 'L22 2LL';
  static readonly C_ADDRESS_LINE_1 = '44';
  static readonly C_ADDRESS_LINE_2 = 'Test St';
  static readonly C_TOWN_OR_CITY = 'Surrey';
  static readonly C_POSTCODE = 'GU27 1LX';
  static readonly D_ADDRESS_LINE_1 = '55';
  static readonly D_ADDRESS_LINE_2 = 'Automation St';
  static readonly D_TOWN_OR_CITY = 'Bristol';
  static readonly D_POSTCODE = 'BS11 9AX';
  static readonly TELEPHONE = '01616699548';
  static readonly SAS_HOF_EMAIL = requiredEnv('SAS_HOF_EMAIL');
  static readonly LANDLORD_EMAIL = 'Landlord.TestEmail@test.uk';
  static readonly DOB_1978 = '01/01/1978';
  static readonly NATIONALITY = 'Spain';
  static readonly REF_NUMBER = 'ZW9005196';
  static readonly REQUEST_NOTICE = 'Request a Notice of Letting to a Disqualified Person from the Home Office';
  static readonly CHECK_PERSON_IS_DISQUALIFIED = 'Check if a person living in your property is still disqualified from renting';
  static readonly REPORT_DISQUALIFIED_PERSON = 'Report that a disqualified person has left your property';
  static readonly TENANTS_MOVE_IN_DATE = '11/11/2015';
  static readonly DISQUALIFIED_NOTICE_DATE = '10/02/1982';
  static readonly TENANTS_MOVE_OUT_DATE = '18/10/2022';
  static readonly RESPONSE_YES = 'Yes';
  static readonly RESPONSE_NO = 'No';
  static readonly YOUR_ADDRESS = 'Your Address';
  static readonly USE_PROPERTY_ADDRESS = 'Use Property Address';
  static readonly LANDLORD = 'Landlord';
  static readonly AGENT = 'Agent';
  static readonly KEY_DETAILS = 'Key details';
  static readonly LANDLORD_DETAILS = 'Landlord details';
  static readonly NOTICE_REQUESTED_FOR_DETAILS = 'Notice requested for';
  static readonly TENANTS_WHO_HAVE_LEFT = 'Tenants who have left';
  static readonly TENANTS_YOU_ARE_CHECKING = 'Tenants you are checking';
}


function requiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is not configured`);
    }
    return value;
}