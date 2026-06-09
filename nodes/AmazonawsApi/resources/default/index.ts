import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Accept Inbound Cross Cluster Search Connection",
					"value": "Accept Inbound Cross Cluster Search Connection",
					"action": "Accept Inbound Cross Cluster Search Connection",
					"description": "Allows the destination domain owner to accept an inbound cross-cluster search connection request.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2015-01-01/es/ccs/inboundConnection/{{$parameter[\"ConnectionId\"]}}/accept"
						}
					}
				},
				{
					"name": "Add Tags",
					"value": "Add Tags",
					"action": "Add Tags",
					"description": "Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-awsresorcetagging\" target=\"_blank\"> Tagging Amazon Elasticsearch Service Domains for more information.</a>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/tags"
						}
					}
				},
				{
					"name": "Associate Package",
					"value": "Associate Package",
					"action": "Associate Package",
					"description": "Associates a package with an Amazon ES domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/packages/associate/{{$parameter[\"PackageID\"]}}/{{$parameter[\"DomainName\"]}}"
						}
					}
				},
				{
					"name": "Authorize Vpc Endpoint Access",
					"value": "Authorize Vpc Endpoint Access",
					"action": "Authorize Vpc Endpoint Access",
					"description": "Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/authorizeVpcEndpointAccess"
						}
					}
				},
				{
					"name": "Cancel Elasticsearch Service Software Update",
					"value": "Cancel Elasticsearch Service Software Update",
					"action": "Cancel Elasticsearch Service Software Update",
					"description": "Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the <code>AutomatedUpdateDate</code> and when the <code>UpdateStatus</code> is in the <code>PENDING_UPDATE</code> state.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/serviceSoftwareUpdate/cancel"
						}
					}
				},
				{
					"name": "Create Elasticsearch Domain",
					"value": "Create Elasticsearch Domain",
					"action": "Create Elasticsearch Domain",
					"description": "Creates a new Elasticsearch domain. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains\" target=\"_blank\">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/domain"
						}
					}
				},
				{
					"name": "Create Outbound Cross Cluster Search Connection",
					"value": "Create Outbound Cross Cluster Search Connection",
					"action": "Create Outbound Cross Cluster Search Connection",
					"description": "Creates a new cross-cluster search connection from a source domain to a destination domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/ccs/outboundConnection"
						}
					}
				},
				{
					"name": "Create Package",
					"value": "Create Package",
					"action": "Create Package",
					"description": "Create a package for use with Amazon ES domains.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/packages"
						}
					}
				},
				{
					"name": "Create Vpc Endpoint",
					"value": "Create Vpc Endpoint",
					"action": "Create Vpc Endpoint",
					"description": "Creates an Amazon OpenSearch Service-managed VPC endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/vpcEndpoints"
						}
					}
				},
				{
					"name": "List Vpc Endpoints",
					"value": "List Vpc Endpoints",
					"action": "List Vpc Endpoints",
					"description": "Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/vpcEndpoints"
						}
					}
				},
				{
					"name": "Delete Elasticsearch Domain",
					"value": "Delete Elasticsearch Domain",
					"action": "Delete Elasticsearch Domain",
					"description": "Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}"
						}
					}
				},
				{
					"name": "Describe Elasticsearch Domain",
					"value": "Describe Elasticsearch Domain",
					"action": "Describe Elasticsearch Domain",
					"description": "Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}"
						}
					}
				},
				{
					"name": "Delete Elasticsearch Service Role",
					"value": "Delete Elasticsearch Service Role",
					"action": "Delete Elasticsearch Service Role",
					"description": "Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-enabling-slr\" target=\"_blank\">Deleting Elasticsearch Service Role</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/es/role"
						}
					}
				},
				{
					"name": "Delete Inbound Cross Cluster Search Connection",
					"value": "Delete Inbound Cross Cluster Search Connection",
					"action": "Delete Inbound Cross Cluster Search Connection",
					"description": "Allows the destination domain owner to delete an existing inbound cross-cluster search connection.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/es/ccs/inboundConnection/{{$parameter[\"ConnectionId\"]}}"
						}
					}
				},
				{
					"name": "Delete Outbound Cross Cluster Search Connection",
					"value": "Delete Outbound Cross Cluster Search Connection",
					"action": "Delete Outbound Cross Cluster Search Connection",
					"description": "Allows the source domain owner to delete an existing outbound cross-cluster search connection.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/es/ccs/outboundConnection/{{$parameter[\"ConnectionId\"]}}"
						}
					}
				},
				{
					"name": "Delete Package",
					"value": "Delete Package",
					"action": "Delete Package",
					"description": "Delete the package.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/packages/{{$parameter[\"PackageID\"]}}"
						}
					}
				},
				{
					"name": "Delete Vpc Endpoint",
					"value": "Delete Vpc Endpoint",
					"action": "Delete Vpc Endpoint",
					"description": "Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2015-01-01/es/vpcEndpoints/{{$parameter[\"VpcEndpointId\"]}}"
						}
					}
				},
				{
					"name": "Describe Domain Auto Tunes",
					"value": "Describe Domain Auto Tunes",
					"action": "Describe Domain Auto Tunes",
					"description": "Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/autoTunes"
						}
					}
				},
				{
					"name": "Describe Domain Change Progress",
					"value": "Describe Domain Change Progress",
					"action": "Describe Domain Change Progress",
					"description": "Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/progress"
						}
					}
				},
				{
					"name": "Describe Elasticsearch Domain Config",
					"value": "Describe Elasticsearch Domain Config",
					"action": "Describe Elasticsearch Domain Config",
					"description": "Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/config"
						}
					}
				},
				{
					"name": "Update Elasticsearch Domain Config",
					"value": "Update Elasticsearch Domain Config",
					"action": "Update Elasticsearch Domain Config",
					"description": "Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/config"
						}
					}
				},
				{
					"name": "Describe Elasticsearch Domains",
					"value": "Describe Elasticsearch Domains",
					"action": "Describe Elasticsearch Domains",
					"description": "Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/domain-info"
						}
					}
				},
				{
					"name": "Describe Elasticsearch Instance Type Limits",
					"value": "Describe Elasticsearch Instance Type Limits",
					"action": "Describe Elasticsearch Instance Type Limits",
					"description": " Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the <code> <a>DomainName</a> </code> to know what Limits are supported for modifying. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/instanceTypeLimits/{{$parameter[\"ElasticsearchVersion\"]}}/{{$parameter[\"InstanceType\"]}}"
						}
					}
				},
				{
					"name": "Describe Inbound Cross Cluster Search Connections",
					"value": "Describe Inbound Cross Cluster Search Connections",
					"action": "Describe Inbound Cross Cluster Search Connections",
					"description": "Lists all the inbound cross-cluster search connections for a destination domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/ccs/inboundConnection/search"
						}
					}
				},
				{
					"name": "Describe Outbound Cross Cluster Search Connections",
					"value": "Describe Outbound Cross Cluster Search Connections",
					"action": "Describe Outbound Cross Cluster Search Connections",
					"description": "Lists all the outbound cross-cluster search connections for a source domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/ccs/outboundConnection/search"
						}
					}
				},
				{
					"name": "Describe Packages",
					"value": "Describe Packages",
					"action": "Describe Packages",
					"description": "Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/packages/describe"
						}
					}
				},
				{
					"name": "Describe Reserved Elasticsearch Instance Offerings",
					"value": "Describe Reserved Elasticsearch Instance Offerings",
					"action": "Describe Reserved Elasticsearch Instance Offerings",
					"description": "Lists available reserved Elasticsearch instance offerings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/reservedInstanceOfferings"
						}
					}
				},
				{
					"name": "Describe Reserved Elasticsearch Instances",
					"value": "Describe Reserved Elasticsearch Instances",
					"action": "Describe Reserved Elasticsearch Instances",
					"description": "Returns information about reserved Elasticsearch instances for this account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/reservedInstances"
						}
					}
				},
				{
					"name": "Describe Vpc Endpoints",
					"value": "Describe Vpc Endpoints",
					"action": "Describe Vpc Endpoints",
					"description": "Describes one or more Amazon OpenSearch Service-managed VPC endpoints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/vpcEndpoints/describe"
						}
					}
				},
				{
					"name": "Dissociate Package",
					"value": "Dissociate Package",
					"action": "Dissociate Package",
					"description": "Dissociates a package from the Amazon ES domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/packages/dissociate/{{$parameter[\"PackageID\"]}}/{{$parameter[\"DomainName\"]}}"
						}
					}
				},
				{
					"name": "Get Compatible Elasticsearch Versions",
					"value": "Get Compatible Elasticsearch Versions",
					"action": "Get Compatible Elasticsearch Versions",
					"description": " Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a <code> <a>DomainName</a> </code> to get all upgrade compatible Elasticsearch versions for that specific domain. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/compatibleVersions"
						}
					}
				},
				{
					"name": "Get Package Version History",
					"value": "Get Package Version History",
					"action": "Get Package Version History",
					"description": "Returns a list of versions of the package, along with their creation time and commit message.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/packages/{{$parameter[\"PackageID\"]}}/history"
						}
					}
				},
				{
					"name": "Get Upgrade History",
					"value": "Get Upgrade History",
					"action": "Get Upgrade History",
					"description": "Retrieves the complete history of the last 10 upgrades that were performed on the domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/upgradeDomain/{{$parameter[\"DomainName\"]}}/history"
						}
					}
				},
				{
					"name": "Get Upgrade Status",
					"value": "Get Upgrade Status",
					"action": "Get Upgrade Status",
					"description": "Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/upgradeDomain/{{$parameter[\"DomainName\"]}}/status"
						}
					}
				},
				{
					"name": "List Domain Names",
					"value": "List Domain Names",
					"action": "List Domain Names",
					"description": "Returns the name of all Elasticsearch domains owned by the current user's account. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/domain"
						}
					}
				},
				{
					"name": "List Domains For Package",
					"value": "List Domains For Package",
					"action": "List Domains For Package",
					"description": "Lists all Amazon ES domains associated with the package.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/packages/{{$parameter[\"PackageID\"]}}/domains"
						}
					}
				},
				{
					"name": "List Elasticsearch Instance Types",
					"value": "List Elasticsearch Instance Types",
					"action": "List Elasticsearch Instance Types",
					"description": "List all Elasticsearch instance types that are supported for given ElasticsearchVersion",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/instanceTypes/{{$parameter[\"ElasticsearchVersion\"]}}"
						}
					}
				},
				{
					"name": "List Elasticsearch Versions",
					"value": "List Elasticsearch Versions",
					"action": "List Elasticsearch Versions",
					"description": "List all supported Elasticsearch versions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/versions"
						}
					}
				},
				{
					"name": "List Packages For Domain",
					"value": "List Packages For Domain",
					"action": "List Packages For Domain",
					"description": "Lists all packages associated with the Amazon ES domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/domain/{{$parameter[\"DomainName\"]}}/packages"
						}
					}
				},
				{
					"name": "List Tags",
					"value": "List Tags",
					"action": "List Tags",
					"description": "Returns all tags for the given Elasticsearch domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/tags/#arn"
						}
					}
				},
				{
					"name": "List Vpc Endpoint Access",
					"value": "List Vpc Endpoint Access",
					"action": "List Vpc Endpoint Access",
					"description": "Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/listVpcEndpointAccess"
						}
					}
				},
				{
					"name": "List Vpc Endpoints For Domain",
					"value": "List Vpc Endpoints For Domain",
					"action": "List Vpc Endpoints For Domain",
					"description": "Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/vpcEndpoints"
						}
					}
				},
				{
					"name": "Purchase Reserved Elasticsearch Instance Offering",
					"value": "Purchase Reserved Elasticsearch Instance Offering",
					"action": "Purchase Reserved Elasticsearch Instance Offering",
					"description": "Allows you to purchase reserved Elasticsearch instances.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/purchaseReservedInstanceOffering"
						}
					}
				},
				{
					"name": "Reject Inbound Cross Cluster Search Connection",
					"value": "Reject Inbound Cross Cluster Search Connection",
					"action": "Reject Inbound Cross Cluster Search Connection",
					"description": "Allows the destination domain owner to reject an inbound cross-cluster search connection request.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2015-01-01/es/ccs/inboundConnection/{{$parameter[\"ConnectionId\"]}}/reject"
						}
					}
				},
				{
					"name": "Remove Tags",
					"value": "Remove Tags",
					"action": "Remove Tags",
					"description": "Removes the specified set of tags from the specified Elasticsearch domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/tags-removal"
						}
					}
				},
				{
					"name": "Revoke Vpc Endpoint Access",
					"value": "Revoke Vpc Endpoint Access",
					"action": "Revoke Vpc Endpoint Access",
					"description": "Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/domain/{{$parameter[\"DomainName\"]}}/revokeVpcEndpointAccess"
						}
					}
				},
				{
					"name": "Start Elasticsearch Service Software Update",
					"value": "Start Elasticsearch Service Software Update",
					"action": "Start Elasticsearch Service Software Update",
					"description": "Schedules a service software update for an Amazon ES domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/serviceSoftwareUpdate/start"
						}
					}
				},
				{
					"name": "Update Package",
					"value": "Update Package",
					"action": "Update Package",
					"description": "Updates a package for use with Amazon ES domains.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/packages/update"
						}
					}
				},
				{
					"name": "Update Vpc Endpoint",
					"value": "Update Vpc Endpoint",
					"action": "Update Vpc Endpoint",
					"description": "Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/vpcEndpoints/update"
						}
					}
				},
				{
					"name": "Upgrade Elasticsearch Domain",
					"value": "Upgrade Elasticsearch Domain",
					"action": "Upgrade Elasticsearch Domain",
					"description": "Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2015-01-01/es/upgradeDomain"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /2015-01-01/es/ccs/inboundConnection/{ConnectionId}/accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "ConnectionId",
			"required": true,
			"description": "The id of the inbound connection that you want to accept.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ARN",
			"name": "ARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href=\"http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html\" target=\"_blank\">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.",
			"routing": {
				"send": {
					"property": "ARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag List",
			"name": "TagList",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of <code>Tag</code> ",
			"routing": {
				"send": {
					"property": "TagList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/packages/associate/{PackageID}/{DomainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Package"
					]
				}
			}
		},
		{
			"displayName": "Package ID",
			"name": "PackageID",
			"required": true,
			"description": "Internal ID of the package that you want to associate with a domain. Use <code>DescribePackages</code> to find this value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Package"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "Name of the domain that you want to associate the package with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Package"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the OpenSearch Service domain to provide access to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Account",
			"name": "Account",
			"type": "string",
			"default": "",
			"description": "The account ID to grant access to.",
			"routing": {
				"send": {
					"property": "Account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Authorize Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/serviceSoftwareUpdate/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/domain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Version",
			"name": "ElasticsearchVersion",
			"type": "string",
			"default": "",
			"description": "String of format X.Y to specify version for the Elasticsearch domain eg. \"1.5\" or \"2.3\". For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains\" target=\"_blank\">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.",
			"routing": {
				"send": {
					"property": "ElasticsearchVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Cluster Config",
			"name": "ElasticsearchClusterConfig",
			"type": "json",
			"default": "{\n  \"InstanceCount\": {},\n  \"DedicatedMasterEnabled\": {},\n  \"ZoneAwarenessEnabled\": {},\n  \"ZoneAwarenessConfig\": {},\n  \"DedicatedMasterType\": {},\n  \"DedicatedMasterCount\": {},\n  \"WarmEnabled\": {},\n  \"WarmType\": {},\n  \"WarmCount\": {},\n  \"ColdStorageOptions\": {}\n}",
			"description": "Specifies the configuration for the domain cluster, such as the type and number of instances.",
			"routing": {
				"send": {
					"property": "ElasticsearchClusterConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "EBS Options",
			"name": "EBSOptions",
			"type": "json",
			"default": "{\n  \"VolumeType\": {},\n  \"VolumeSize\": {},\n  \"Iops\": {},\n  \"Throughput\": {}\n}",
			"description": "Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs\" target=\"_blank\"> Configuring EBS-based Storage</a>.",
			"routing": {
				"send": {
					"property": "EBSOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Access Policies",
			"name": "AccessPolicies",
			"type": "string",
			"default": "",
			"description": "Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies\" target=\"_blank\">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.",
			"routing": {
				"send": {
					"property": "AccessPolicies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Snapshot Options",
			"name": "SnapshotOptions",
			"type": "json",
			"default": "{}",
			"description": "Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.",
			"routing": {
				"send": {
					"property": "SnapshotOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "VPC Options",
			"name": "VPCOptions",
			"type": "json",
			"default": "{\n  \"SubnetIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {}\n}",
			"description": "Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html\" target=\"_blank\"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.",
			"routing": {
				"send": {
					"property": "VPCOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Cognito Options",
			"name": "CognitoOptions",
			"type": "json",
			"default": "{\n  \"UserPoolId\": {},\n  \"IdentityPoolId\": {},\n  \"RoleArn\": {}\n}",
			"description": "Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html\" target=\"_blank\">Amazon Cognito Authentication for Kibana</a>.",
			"routing": {
				"send": {
					"property": "CognitoOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Encryption At Rest Options",
			"name": "EncryptionAtRestOptions",
			"type": "json",
			"default": "{\n  \"KmsKeyId\": {}\n}",
			"description": "Specifies the Encryption At Rest Options.",
			"routing": {
				"send": {
					"property": "EncryptionAtRestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Node To Node Encryption Options",
			"name": "NodeToNodeEncryptionOptions",
			"type": "json",
			"default": "{}",
			"description": "Specifies the node-to-node encryption options.",
			"routing": {
				"send": {
					"property": "NodeToNodeEncryptionOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Advanced Options",
			"name": "AdvancedOptions",
			"type": "json",
			"default": "{}",
			"description": "<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options\" target=\"_blank\">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options\">Configuring Advanced Options</a>.</p>",
			"routing": {
				"send": {
					"property": "AdvancedOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Log Publishing Options",
			"name": "LogPublishingOptions",
			"type": "json",
			"default": "{}",
			"description": "Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.",
			"routing": {
				"send": {
					"property": "LogPublishingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Endpoint Options",
			"name": "DomainEndpointOptions",
			"type": "json",
			"default": "{\n  \"TLSSecurityPolicy\": {},\n  \"CustomEndpointEnabled\": {},\n  \"CustomEndpoint\": {},\n  \"CustomEndpointCertificateArn\": {}\n}",
			"description": "Options to configure endpoint for the Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "DomainEndpointOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Advanced Security Options",
			"name": "AdvancedSecurityOptions",
			"type": "json",
			"default": "{\n  \"InternalUserDatabaseEnabled\": {},\n  \"MasterUserOptions\": {},\n  \"SAMLOptions\": {},\n  \"AnonymousAuthEnabled\": {}\n}",
			"description": "Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).",
			"routing": {
				"send": {
					"property": "AdvancedSecurityOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Auto Tune Options",
			"name": "AutoTuneOptions",
			"type": "json",
			"default": "{\n  \"MaintenanceSchedules\": {}\n}",
			"description": "Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.",
			"routing": {
				"send": {
					"property": "AutoTuneOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Tag List",
			"name": "TagList",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of <code>Tag</code> ",
			"routing": {
				"send": {
					"property": "TagList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/ccs/outboundConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Domain Info",
			"name": "SourceDomainInfo",
			"type": "json",
			"default": "{}",
			"description": "Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "SourceDomainInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Domain Info",
			"name": "DestinationDomainInfo",
			"type": "json",
			"default": "{}",
			"description": "Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "DestinationDomainInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Alias",
			"name": "ConnectionAlias",
			"type": "string",
			"default": "",
			"description": "Specifies the connection alias that will be used by the customer for this connection.",
			"routing": {
				"send": {
					"property": "ConnectionAlias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/packages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Package Name",
			"name": "PackageName",
			"type": "string",
			"default": "",
			"description": "Unique identifier for the package.",
			"routing": {
				"send": {
					"property": "PackageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Package Type",
			"name": "PackageType",
			"type": "options",
			"default": "TXT-DICTIONARY",
			"description": "Type of package. Currently supports only TXT-DICTIONARY.",
			"options": [
				{
					"name": "TXT DICTIONARY",
					"value": "TXT-DICTIONARY"
				}
			],
			"routing": {
				"send": {
					"property": "PackageType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"displayName": "Package Description",
			"name": "PackageDescription",
			"type": "string",
			"default": "",
			"description": "Description of the package.",
			"routing": {
				"send": {
					"property": "PackageDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Package Source",
			"name": "PackageSource",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>",
			"routing": {
				"send": {
					"property": "PackageSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Package"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/vpcEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Arn",
			"name": "DomainArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the domain to grant access to.",
			"routing": {
				"send": {
					"property": "DomainArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Options",
			"name": "VpcOptions",
			"type": "json",
			"default": "{\n  \"SubnetIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {}\n}",
			"description": "Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html\" target=\"_blank\"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.",
			"routing": {
				"send": {
					"property": "VpcOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Unique, case-sensitive identifier to ensure idempotency of the request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/vpcEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Identifier to allow retrieval of paginated results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/es/domain/{DomainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the Elasticsearch domain that you want to permanently delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the Elasticsearch domain for which you want information.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/es/role",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Elasticsearch Service Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Elasticsearch Service Role"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/es/ccs/inboundConnection/{ConnectionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "ConnectionId",
			"required": true,
			"description": "The id of the inbound connection that you want to permanently delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/es/ccs/outboundConnection/{ConnectionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "ConnectionId",
			"required": true,
			"description": "The id of the outbound connection that you want to permanently delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Outbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/packages/{PackageID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Package"
					]
				}
			}
		},
		{
			"displayName": "Package ID",
			"name": "PackageID",
			"required": true,
			"description": "Internal ID of the package that you want to delete. Use <code>DescribePackages</code> to find this value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Package"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2015-01-01/es/vpcEndpoints/{VpcEndpointId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Vpc Endpoint ID",
			"name": "VpcEndpointId",
			"required": true,
			"description": "The unique identifier of the endpoint to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}/autoTunes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "Specifies the domain name for which you want Auto-Tune action details.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " Set this value to limit the number of results returned. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Auto Tunes"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}/progress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Change Progress"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The domain you want to get the progress information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Change Progress"
					]
				}
			}
		},
		{
			"displayName": "Changeid",
			"name": "changeid",
			"description": "The specific change ID for which you want to get progress information. This is an optional parameter. If omitted, the service returns information about the most recent configuration change. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changeid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Change Progress"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Domain Change Progress"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The Elasticsearch domain that you want to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/domain/{DomainName}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the Elasticsearch domain that you are updating. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Cluster Config",
			"name": "ElasticsearchClusterConfig",
			"type": "json",
			"default": "{\n  \"InstanceCount\": {},\n  \"DedicatedMasterEnabled\": {},\n  \"ZoneAwarenessEnabled\": {},\n  \"ZoneAwarenessConfig\": {},\n  \"DedicatedMasterType\": {},\n  \"DedicatedMasterCount\": {},\n  \"WarmEnabled\": {},\n  \"WarmType\": {},\n  \"WarmCount\": {},\n  \"ColdStorageOptions\": {}\n}",
			"description": "Specifies the configuration for the domain cluster, such as the type and number of instances.",
			"routing": {
				"send": {
					"property": "ElasticsearchClusterConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "EBS Options",
			"name": "EBSOptions",
			"type": "json",
			"default": "{\n  \"VolumeType\": {},\n  \"VolumeSize\": {},\n  \"Iops\": {},\n  \"Throughput\": {}\n}",
			"description": "Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs\" target=\"_blank\"> Configuring EBS-based Storage</a>.",
			"routing": {
				"send": {
					"property": "EBSOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Snapshot Options",
			"name": "SnapshotOptions",
			"type": "json",
			"default": "{}",
			"description": "Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.",
			"routing": {
				"send": {
					"property": "SnapshotOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "VPC Options",
			"name": "VPCOptions",
			"type": "json",
			"default": "{\n  \"SubnetIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {}\n}",
			"description": "Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html\" target=\"_blank\"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.",
			"routing": {
				"send": {
					"property": "VPCOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Cognito Options",
			"name": "CognitoOptions",
			"type": "json",
			"default": "{\n  \"UserPoolId\": {},\n  \"IdentityPoolId\": {},\n  \"RoleArn\": {}\n}",
			"description": "Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html\" target=\"_blank\">Amazon Cognito Authentication for Kibana</a>.",
			"routing": {
				"send": {
					"property": "CognitoOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Advanced Options",
			"name": "AdvancedOptions",
			"type": "json",
			"default": "{}",
			"description": "<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options\" target=\"_blank\">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options\">Configuring Advanced Options</a>.</p>",
			"routing": {
				"send": {
					"property": "AdvancedOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Access Policies",
			"name": "AccessPolicies",
			"type": "string",
			"default": "",
			"description": "Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies\" target=\"_blank\">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.",
			"routing": {
				"send": {
					"property": "AccessPolicies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Log Publishing Options",
			"name": "LogPublishingOptions",
			"type": "json",
			"default": "{}",
			"description": "Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.",
			"routing": {
				"send": {
					"property": "LogPublishingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Domain Endpoint Options",
			"name": "DomainEndpointOptions",
			"type": "json",
			"default": "{\n  \"TLSSecurityPolicy\": {},\n  \"CustomEndpointEnabled\": {},\n  \"CustomEndpoint\": {},\n  \"CustomEndpointCertificateArn\": {}\n}",
			"description": "Options to configure endpoint for the Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "DomainEndpointOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Advanced Security Options",
			"name": "AdvancedSecurityOptions",
			"type": "json",
			"default": "{\n  \"InternalUserDatabaseEnabled\": {},\n  \"MasterUserOptions\": {},\n  \"SAMLOptions\": {},\n  \"AnonymousAuthEnabled\": {}\n}",
			"description": "Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).",
			"routing": {
				"send": {
					"property": "AdvancedSecurityOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Node To Node Encryption Options",
			"name": "NodeToNodeEncryptionOptions",
			"type": "json",
			"default": "{}",
			"description": "Specifies the node-to-node encryption options.",
			"routing": {
				"send": {
					"property": "NodeToNodeEncryptionOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Encryption At Rest Options",
			"name": "EncryptionAtRestOptions",
			"type": "json",
			"default": "{\n  \"KmsKeyId\": {}\n}",
			"description": "Specifies the Encryption At Rest Options.",
			"routing": {
				"send": {
					"property": "EncryptionAtRestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Auto Tune Options",
			"name": "AutoTuneOptions",
			"type": "json",
			"default": "{\n  \"RollbackOnDisable\": {},\n  \"MaintenanceSchedules\": {}\n}",
			"description": "Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.",
			"routing": {
				"send": {
					"property": "AutoTuneOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "DryRun",
			"type": "boolean",
			"default": true,
			"description": " This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ",
			"routing": {
				"send": {
					"property": "DryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Elasticsearch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/domain-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domains"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Names",
			"name": "DomainNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of Elasticsearch domain names.",
			"routing": {
				"send": {
					"property": "DomainNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domains"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Domains"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Instance Type Limits"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": " DomainName represents the name of the Domain that we are trying to modify. This should be present only if we are querying for Elasticsearch <code> <a>Limits</a> </code> for existing domain. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Instance Type Limits"
					]
				}
			}
		},
		{
			"displayName": "Instance Type",
			"name": "InstanceType",
			"required": true,
			"description": " The instance type for an Elasticsearch cluster for which Elasticsearch <code> <a>Limits</a> </code> are needed. ",
			"default": "m3.medium.elasticsearch",
			"type": "options",
			"options": [
				{
					"name": "M 3 Medium Elasticsearch",
					"value": "m3.medium.elasticsearch"
				},
				{
					"name": "M 3 Large Elasticsearch",
					"value": "m3.large.elasticsearch"
				},
				{
					"name": "M 3 Xlarge Elasticsearch",
					"value": "m3.xlarge.elasticsearch"
				},
				{
					"name": "M 3 2 Xlarge Elasticsearch",
					"value": "m3.2xlarge.elasticsearch"
				},
				{
					"name": "M 4 Large Elasticsearch",
					"value": "m4.large.elasticsearch"
				},
				{
					"name": "M 4 Xlarge Elasticsearch",
					"value": "m4.xlarge.elasticsearch"
				},
				{
					"name": "M 4 2 Xlarge Elasticsearch",
					"value": "m4.2xlarge.elasticsearch"
				},
				{
					"name": "M 4 4 Xlarge Elasticsearch",
					"value": "m4.4xlarge.elasticsearch"
				},
				{
					"name": "M 4 10 Xlarge Elasticsearch",
					"value": "m4.10xlarge.elasticsearch"
				},
				{
					"name": "M 5 Large Elasticsearch",
					"value": "m5.large.elasticsearch"
				},
				{
					"name": "M 5 Xlarge Elasticsearch",
					"value": "m5.xlarge.elasticsearch"
				},
				{
					"name": "M 5 2 Xlarge Elasticsearch",
					"value": "m5.2xlarge.elasticsearch"
				},
				{
					"name": "M 5 4 Xlarge Elasticsearch",
					"value": "m5.4xlarge.elasticsearch"
				},
				{
					"name": "M 5 12 Xlarge Elasticsearch",
					"value": "m5.12xlarge.elasticsearch"
				},
				{
					"name": "R 5 Large Elasticsearch",
					"value": "r5.large.elasticsearch"
				},
				{
					"name": "R 5 Xlarge Elasticsearch",
					"value": "r5.xlarge.elasticsearch"
				},
				{
					"name": "R 5 2 Xlarge Elasticsearch",
					"value": "r5.2xlarge.elasticsearch"
				},
				{
					"name": "R 5 4 Xlarge Elasticsearch",
					"value": "r5.4xlarge.elasticsearch"
				},
				{
					"name": "R 5 12 Xlarge Elasticsearch",
					"value": "r5.12xlarge.elasticsearch"
				},
				{
					"name": "C 5 Large Elasticsearch",
					"value": "c5.large.elasticsearch"
				},
				{
					"name": "C 5 Xlarge Elasticsearch",
					"value": "c5.xlarge.elasticsearch"
				},
				{
					"name": "C 5 2 Xlarge Elasticsearch",
					"value": "c5.2xlarge.elasticsearch"
				},
				{
					"name": "C 5 4 Xlarge Elasticsearch",
					"value": "c5.4xlarge.elasticsearch"
				},
				{
					"name": "C 5 9 Xlarge Elasticsearch",
					"value": "c5.9xlarge.elasticsearch"
				},
				{
					"name": "C 5 18 Xlarge Elasticsearch",
					"value": "c5.18xlarge.elasticsearch"
				},
				{
					"name": "Ultrawarm 1 Medium Elasticsearch",
					"value": "ultrawarm1.medium.elasticsearch"
				},
				{
					"name": "Ultrawarm 1 Large Elasticsearch",
					"value": "ultrawarm1.large.elasticsearch"
				},
				{
					"name": "T 2 Micro Elasticsearch",
					"value": "t2.micro.elasticsearch"
				},
				{
					"name": "T 2 Small Elasticsearch",
					"value": "t2.small.elasticsearch"
				},
				{
					"name": "T 2 Medium Elasticsearch",
					"value": "t2.medium.elasticsearch"
				},
				{
					"name": "R 3 Large Elasticsearch",
					"value": "r3.large.elasticsearch"
				},
				{
					"name": "R 3 Xlarge Elasticsearch",
					"value": "r3.xlarge.elasticsearch"
				},
				{
					"name": "R 3 2 Xlarge Elasticsearch",
					"value": "r3.2xlarge.elasticsearch"
				},
				{
					"name": "R 3 4 Xlarge Elasticsearch",
					"value": "r3.4xlarge.elasticsearch"
				},
				{
					"name": "R 3 8 Xlarge Elasticsearch",
					"value": "r3.8xlarge.elasticsearch"
				},
				{
					"name": "I 2 Xlarge Elasticsearch",
					"value": "i2.xlarge.elasticsearch"
				},
				{
					"name": "I 2 2 Xlarge Elasticsearch",
					"value": "i2.2xlarge.elasticsearch"
				},
				{
					"name": "D 2 Xlarge Elasticsearch",
					"value": "d2.xlarge.elasticsearch"
				},
				{
					"name": "D 2 2 Xlarge Elasticsearch",
					"value": "d2.2xlarge.elasticsearch"
				},
				{
					"name": "D 2 4 Xlarge Elasticsearch",
					"value": "d2.4xlarge.elasticsearch"
				},
				{
					"name": "D 2 8 Xlarge Elasticsearch",
					"value": "d2.8xlarge.elasticsearch"
				},
				{
					"name": "C 4 Large Elasticsearch",
					"value": "c4.large.elasticsearch"
				},
				{
					"name": "C 4 Xlarge Elasticsearch",
					"value": "c4.xlarge.elasticsearch"
				},
				{
					"name": "C 4 2 Xlarge Elasticsearch",
					"value": "c4.2xlarge.elasticsearch"
				},
				{
					"name": "C 4 4 Xlarge Elasticsearch",
					"value": "c4.4xlarge.elasticsearch"
				},
				{
					"name": "C 4 8 Xlarge Elasticsearch",
					"value": "c4.8xlarge.elasticsearch"
				},
				{
					"name": "R 4 Large Elasticsearch",
					"value": "r4.large.elasticsearch"
				},
				{
					"name": "R 4 Xlarge Elasticsearch",
					"value": "r4.xlarge.elasticsearch"
				},
				{
					"name": "R 4 2 Xlarge Elasticsearch",
					"value": "r4.2xlarge.elasticsearch"
				},
				{
					"name": "R 4 4 Xlarge Elasticsearch",
					"value": "r4.4xlarge.elasticsearch"
				},
				{
					"name": "R 4 8 Xlarge Elasticsearch",
					"value": "r4.8xlarge.elasticsearch"
				},
				{
					"name": "R 4 16 Xlarge Elasticsearch",
					"value": "r4.16xlarge.elasticsearch"
				},
				{
					"name": "I 3 Large Elasticsearch",
					"value": "i3.large.elasticsearch"
				},
				{
					"name": "I 3 Xlarge Elasticsearch",
					"value": "i3.xlarge.elasticsearch"
				},
				{
					"name": "I 3 2 Xlarge Elasticsearch",
					"value": "i3.2xlarge.elasticsearch"
				},
				{
					"name": "I 3 4 Xlarge Elasticsearch",
					"value": "i3.4xlarge.elasticsearch"
				},
				{
					"name": "I 3 8 Xlarge Elasticsearch",
					"value": "i3.8xlarge.elasticsearch"
				},
				{
					"name": "I 3 16 Xlarge Elasticsearch",
					"value": "i3.16xlarge.elasticsearch"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Instance Type Limits"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Version",
			"name": "ElasticsearchVersion",
			"required": true,
			"description": " Version of Elasticsearch for which <code> <a>Limits</a> </code> are needed. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Instance Type Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Elasticsearch Instance Type Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/ccs/inboundConnection/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": " A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " Set this value to limit the number of results returned. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/ccs/outboundConnection/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Values\": {}\n  }\n]",
			"description": " A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " Set this value to limit the number of results returned. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Outbound Cross Cluster Search Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/packages/describe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " Set this value to limit the number of results returned. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Packages"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/reservedInstanceOfferings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Offering ID",
			"name": "offeringId",
			"description": "The offering identifier filter value. Use this parameter to show only the available offering that matches the specified reservation identifier.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "offeringId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Set this value to limit the number of results returned. If not specified, defaults to 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instance Offerings"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/reservedInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Reservation ID",
			"name": "reservationId",
			"description": "The reserved instance identifier filter value. Use this parameter to show only the reservation that matches the specified reserved Elasticsearch instance ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reservationId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Set this value to limit the number of results returned. If not specified, defaults to 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reserved Elasticsearch Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/vpcEndpoints/describe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Endpoints"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Endpoint Ids",
			"name": "VpcEndpointIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The unique identifiers of the endpoints to get information about.",
			"routing": {
				"send": {
					"property": "VpcEndpointIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/packages/dissociate/{PackageID}/{DomainName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dissociate Package"
					]
				}
			}
		},
		{
			"displayName": "Package ID",
			"name": "PackageID",
			"required": true,
			"description": "Internal ID of the package that you want to associate with a domain. Use <code>DescribePackages</code> to find this value.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dissociate Package"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "Name of the domain that you want to associate the package with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dissociate Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dissociate Package"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/compatibleVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compatible Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compatible Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compatible Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/packages/{PackageID}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Package ID",
			"name": "PackageID",
			"required": true,
			"description": "Returns an audit history of versions of the package.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Limits results to a maximum number of versions.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Package Version History"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/upgradeDomain/{DomainName}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade History"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/upgradeDomain/{DomainName}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade Status"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Upgrade Status"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/domain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Names"
					]
				}
			}
		},
		{
			"displayName": "Engine Type",
			"name": "engineType",
			"description": " Optional parameter to filter the output by domain engine type. Acceptable values are 'Elasticsearch' and 'OpenSearch'. ",
			"default": "OpenSearch",
			"type": "options",
			"options": [
				{
					"name": "Open Search",
					"value": "OpenSearch"
				},
				{
					"name": "Elasticsearch",
					"value": "Elasticsearch"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "engineType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Names"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domain Names"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/packages/{PackageID}/domains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Package ID",
			"name": "PackageID",
			"required": true,
			"description": "The package for which to list domains.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Limits results to a maximum number of domains.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Domains For Package"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/instanceTypes/{ElasticsearchVersion}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Elasticsearch Version",
			"name": "ElasticsearchVersion",
			"required": true,
			"description": "Version of Elasticsearch for which list of supported elasticsearch instance types are needed. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "DomainName represents the name of the Domain that we are trying to modify. This should be present only if we are querying for list of available Elasticsearch instance types when modifying existing domain. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " Set this value to limit the number of results returned. Value provided must be greater than 30 else it wont be honored. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "NextToken should be sent in case if earlier API call produced result containing NextToken. It is used for pagination. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Instance Types"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " Set this value to limit the number of results returned. Value provided must be greater than 10 else it wont be honored. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Elasticsearch Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/domain/{DomainName}/packages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the domain for which you want to list associated packages.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Limits results to a maximum number of packages.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Packages For Domain"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/tags/#arn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"required": true,
			"description": " Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "arn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the OpenSearch Service domain to retrieve access information for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Provides an identifier to allow retrieval of paginated results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "GET /2015-01-01/es/domain/{DomainName}/vpcEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints For Domain"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "Name of the ElasticSearch domain whose VPC endpoints are to be listed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints For Domain"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Provides an identifier to allow retrieval of paginated results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints For Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Vpc Endpoints For Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/purchaseReservedInstanceOffering",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Reserved Elasticsearch Instance Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reserved Elasticsearch Instance Offering ID",
			"name": "ReservedElasticsearchInstanceOfferingId",
			"type": "string",
			"default": "",
			"description": "The ID of the reserved Elasticsearch instance offering to purchase.",
			"routing": {
				"send": {
					"property": "ReservedElasticsearchInstanceOfferingId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Reserved Elasticsearch Instance Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reservation Name",
			"name": "ReservationName",
			"type": "string",
			"default": "",
			"description": "A customer-specified identifier to track this reservation.",
			"routing": {
				"send": {
					"property": "ReservationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Reserved Elasticsearch Instance Offering"
					]
				}
			}
		},
		{
			"displayName": "Instance Count",
			"name": "InstanceCount",
			"type": "number",
			"default": 0,
			"description": "Specifies the number of EC2 instances in the Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "InstanceCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Reserved Elasticsearch Instance Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Reserved Elasticsearch Instance Offering"
					]
				}
			}
		},
		{
			"displayName": "PUT /2015-01-01/es/ccs/inboundConnection/{ConnectionId}/reject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Connection ID",
			"name": "ConnectionId",
			"required": true,
			"description": "The id of the inbound connection that you want to reject.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Inbound Cross Cluster Search Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/tags-removal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ARN",
			"name": "ARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href=\"http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html\" target=\"_blank\">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.",
			"routing": {
				"send": {
					"property": "ARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"required": true,
			"description": "The name of the OpenSearch Service domain.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Account",
			"name": "Account",
			"type": "string",
			"default": "",
			"description": "The account ID to revoke access from.",
			"routing": {
				"send": {
					"property": "Account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Revoke Vpc Endpoint Access"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/serviceSoftwareUpdate/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Elasticsearch Service Software Update"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/packages/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Package ID",
			"name": "PackageID",
			"type": "string",
			"default": "",
			"description": "Unique identifier for the package.",
			"routing": {
				"send": {
					"property": "PackageID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Package Source",
			"name": "PackageSource",
			"type": "json",
			"default": "{\n  \"S3Key\": {}\n}",
			"description": "The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>",
			"routing": {
				"send": {
					"property": "PackageSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"displayName": "Package Description",
			"name": "PackageDescription",
			"type": "string",
			"default": "",
			"description": "New description of the package.",
			"routing": {
				"send": {
					"property": "PackageDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"displayName": "Commit Message",
			"name": "CommitMessage",
			"type": "string",
			"default": "",
			"description": "An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.",
			"routing": {
				"send": {
					"property": "CommitMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Package"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/vpcEndpoints/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Endpoint ID",
			"name": "VpcEndpointId",
			"type": "string",
			"default": "",
			"description": "Unique identifier of the VPC endpoint to be updated.",
			"routing": {
				"send": {
					"property": "VpcEndpointId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Options",
			"name": "VpcOptions",
			"type": "json",
			"default": "{\n  \"SubnetIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {}\n}",
			"description": "Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href=\"http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html\" target=\"_blank\"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.",
			"routing": {
				"send": {
					"property": "VpcOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /2015-01-01/es/upgradeDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Elasticsearch Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Elasticsearch Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Version",
			"name": "TargetVersion",
			"type": "string",
			"default": "",
			"description": "The version of Elasticsearch that you intend to upgrade the domain to.",
			"routing": {
				"send": {
					"property": "TargetVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Perform Check Only",
			"name": "PerformCheckOnly",
			"type": "boolean",
			"default": true,
			"description": " This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ",
			"routing": {
				"send": {
					"property": "PerformCheckOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Elasticsearch Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Upgrade Elasticsearch Domain"
					]
				}
			}
		},
];
